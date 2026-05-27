import { isFirebaseEnabled, db } from './config';
import { 
  collection, 
  addDoc, 
  setDoc,
  getDoc,
  getDocs,
  doc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  where,
  serverTimestamp,
  writeBatch
} from 'firebase/firestore';

// ==========================================
// PubSub LocalStorage Simulation Registry
// ==========================================
// This registry simulates real-time Firestore listeners for LocalStorage fallback
const listeners = {
  members: [],
  plans: [],
  payments: [],
  attendance: [],
  messages: [],
  notifications: []
};

const notifyListeners = (key) => {
  const data = getLocalData(key);
  listeners[key].forEach(callback => callback(data));
};

const getLocalData = (key) => {
  const item = localStorage.getItem(`gym_${key}`);
  return item ? JSON.parse(item) : [];
};

const setLocalData = (key, data) => {
  localStorage.setItem(`gym_${key}`, JSON.stringify(data));
  notifyListeners(key);
};

// ==========================================
// Base CRUD Helpers (Dual Mode)
// ==========================================

// --- MEMBERS ---
export const subscribeMembers = (callback) => {
  if (isFirebaseEnabled) {
    const q = query(collection(db, 'members'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(list);
    }, (error) => {
      console.error("Firestore members error:", error);
    });
  } else {
    listeners.members.push(callback);
    callback(getLocalData('members'));
    return () => {
      listeners.members = listeners.members.filter(cb => cb !== callback);
    };
  }
};

export const addMember = async (data) => {
  if (isFirebaseEnabled) {
    const docRef = await addDoc(collection(db, 'members'), {
      ...data,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } else {
    const list = getLocalData('members');
    const newDoc = {
      id: 'mem_' + Math.random().toString(36).substr(2, 9),
      ...data,
      createdAt: new Date().toISOString()
    };
    list.unshift(newDoc);
    setLocalData('members', list);
    // Auto-create initial notification if expired
    if (newDoc.paymentStatus === 'Expired' || newDoc.paymentStatus === 'Pending') {
      addNotification({
        title: `Membership Alert: ${newDoc.name}`,
        message: `Membership status is ${newDoc.paymentStatus}. Renew action required.`,
        type: 'alert',
        targetId: newDoc.id
      });
    }
    return newDoc.id;
  }
};

export const updateMember = async (id, data) => {
  if (isFirebaseEnabled) {
    await updateDoc(doc(db, 'members', id), data);
  } else {
    const list = getLocalData('members');
    const index = list.findIndex(m => m.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...data, updatedAt: new Date().toISOString() };
      setLocalData('members', list);
    }
  }
};

export const deleteMember = async (id) => {
  if (isFirebaseEnabled) {
    await deleteDoc(doc(db, 'members', id));
  } else {
    // Delete payments and attendance associated
    let list = getLocalData('members');
    list = list.filter(m => m.id !== id);
    setLocalData('members', list);

    let payList = getLocalData('payments');
    payList = payList.filter(p => p.memberId !== id);
    setLocalData('payments', payList);

    let attList = getLocalData('attendance');
    attList = attList.filter(a => a.memberId !== id);
    setLocalData('attendance', attList);
  }
};

// --- MEMBERSHIP PLANS ---
export const subscribePlans = (callback) => {
  if (isFirebaseEnabled) {
    const q = query(collection(db, 'membershipPlans'), orderBy('duration', 'asc'));
    return onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(list);
    });
  } else {
    listeners.plans.push(callback);
    callback(getLocalData('plans'));
    return () => {
      listeners.plans = listeners.plans.filter(cb => cb !== callback);
    };
  }
};

export const addPlan = async (data) => {
  if (isFirebaseEnabled) {
    const docRef = await addDoc(collection(db, 'membershipPlans'), data);
    return docRef.id;
  } else {
    const list = getLocalData('plans');
    const newDoc = {
      id: 'plan_' + Math.random().toString(36).substr(2, 9),
      ...data
    };
    list.push(newDoc);
    setLocalData('plans', list);
    return newDoc.id;
  }
};

export const updatePlan = async (id, data) => {
  if (isFirebaseEnabled) {
    await updateDoc(doc(db, 'membershipPlans', id), data);
  } else {
    const list = getLocalData('plans');
    const index = list.findIndex(p => p.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...data };
      setLocalData('plans', list);
    }
  }
};

export const deletePlan = async (id) => {
  if (isFirebaseEnabled) {
    await deleteDoc(doc(db, 'membershipPlans', id));
  } else {
    let list = getLocalData('plans');
    list = list.filter(p => p.id !== id);
    setLocalData('plans', list);
  }
};

// --- PAYMENTS ---
export const subscribePayments = (callback) => {
  if (isFirebaseEnabled) {
    const q = query(collection(db, 'payments'), orderBy('date', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(list);
    });
  } else {
    listeners.payments.push(callback);
    callback(getLocalData('payments'));
    return () => {
      listeners.payments = listeners.payments.filter(cb => cb !== callback);
    };
  }
};

export const addPayment = async (data) => {
  if (isFirebaseEnabled) {
    const docRef = await addDoc(collection(db, 'payments'), {
      ...data,
      createdAt: serverTimestamp()
    });
    // Update Member payment status and dates
    const memberRef = doc(db, 'members', data.memberId);
    await updateDoc(memberRef, {
      paymentStatus: 'Paid',
      planId: data.planId,
      planName: data.planName,
      startDate: data.startDate,
      expiryDate: data.expiryDate
    });
    return docRef.id;
  } else {
    const list = getLocalData('payments');
    const newDoc = {
      id: 'pay_' + Math.random().toString(36).substr(2, 9),
      ...data,
      createdAt: new Date().toISOString()
    };
    list.unshift(newDoc);
    setLocalData('payments', list);

    // Update matching member record
    const memList = getLocalData('members');
    const mIdx = memList.findIndex(m => m.id === data.memberId);
    if (mIdx !== -1) {
      memList[mIdx] = {
        ...memList[mIdx],
        paymentStatus: 'Paid',
        planId: data.planId,
        planName: data.planName,
        startDate: data.startDate,
        expiryDate: data.expiryDate
      };
      setLocalData('members', memList);
    }
    
    // Add success notification
    addNotification({
      title: 'Payment Received',
      message: `Received $${data.amount} from ${data.memberName} for plan: ${data.planName}.`,
      type: 'info'
    });
    return newDoc.id;
  }
};

// --- ATTENDANCE ---
export const subscribeAttendance = (callback) => {
  if (isFirebaseEnabled) {
    const q = query(collection(db, 'attendance'), orderBy('timestamp', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(list);
    });
  } else {
    listeners.attendance.push(callback);
    callback(getLocalData('attendance'));
    return () => {
      listeners.attendance = listeners.attendance.filter(cb => cb !== callback);
    };
  }
};

export const markAttendance = async (data) => {
  // data format: { memberId, memberName, dateStr, status: 'Present' | 'Absent' }
  const recordId = `${data.memberId}_${data.dateStr}`;

  if (isFirebaseEnabled) {
    const docRef = doc(db, 'attendance', recordId);
    await setDoc(docRef, {
      ...data,
      timestamp: serverTimestamp()
    });
  } else {
    const list = getLocalData('attendance');
    const index = list.findIndex(a => a.id === recordId);
    const newRec = {
      id: recordId,
      ...data,
      timestamp: new Date().toISOString()
    };

    if (index !== -1) {
      list[index] = newRec;
    } else {
      list.unshift(newRec);
    }
    setLocalData('attendance', list);

    // Update last active attendance on member
    const memList = getLocalData('members');
    const mIdx = memList.findIndex(m => m.id === data.memberId);
    if (mIdx !== -1) {
      memList[mIdx] = {
        ...memList[mIdx],
        lastAttendance: data.dateStr
      };
      setLocalData('members', memList);
    }
  }
};

// --- PUBLIC INQUIRIES / CONTACT MESSAGES ---
export const subscribeMessages = (callback) => {
  if (isFirebaseEnabled) {
    const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(list);
    });
  } else {
    listeners.messages.push(callback);
    callback(getLocalData('messages'));
    return () => {
      listeners.messages = listeners.messages.filter(cb => cb !== callback);
    };
  }
};

export const addMessage = async (data) => {
  if (isFirebaseEnabled) {
    await addDoc(collection(db, 'messages'), {
      ...data,
      createdAt: serverTimestamp(),
      read: false
    });
  } else {
    const list = getLocalData('messages');
    const newDoc = {
      id: 'msg_' + Math.random().toString(36).substr(2, 9),
      ...data,
      read: false,
      createdAt: new Date().toISOString()
    };
    list.unshift(newDoc);
    setLocalData('messages', list);

    // Dynamic Admin notifications inside dashboard
    addNotification({
      title: 'New Site Inquiry',
      message: `Message from ${data.name}: "${data.message.substring(0, 40)}..."`,
      type: 'message'
    });
  }
};

export const toggleMessageRead = async (id, currentStatus) => {
  if (isFirebaseEnabled) {
    await updateDoc(doc(db, 'messages', id), { read: !currentStatus });
  } else {
    const list = getLocalData('messages');
    const idx = list.findIndex(m => m.id === id);
    if (idx !== -1) {
      list[idx].read = !currentStatus;
      setLocalData('messages', list);
    }
  }
};

// --- NOTIFICATIONS SYSTEM ---
export const subscribeNotifications = (callback) => {
  if (isFirebaseEnabled) {
    const q = query(collection(db, 'notifications'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(list);
    });
  } else {
    listeners.notifications.push(callback);
    callback(getLocalData('notifications'));
    return () => {
      listeners.notifications = listeners.notifications.filter(cb => cb !== callback);
    };
  }
};

export const addNotification = async (data) => {
  // data: { title, message, type: 'alert'|'info'|'message', targetId? }
  if (isFirebaseEnabled) {
    await addDoc(collection(db, 'notifications'), {
      ...data,
      createdAt: serverTimestamp(),
      read: false
    });
  } else {
    const list = getLocalData('notifications');
    const newDoc = {
      id: 'notif_' + Math.random().toString(36).substr(2, 9),
      ...data,
      read: false,
      createdAt: new Date().toISOString()
    };
    list.unshift(newDoc);
    // Limit to 20 notifications locally
    if (list.length > 20) list.pop();
    setLocalData('notifications', list);
  }
};

export const dismissNotification = async (id) => {
  if (isFirebaseEnabled) {
    await deleteDoc(doc(db, 'notifications', id));
  } else {
    let list = getLocalData('notifications');
    list = list.filter(n => n.id !== id);
    setLocalData('notifications', list);
  }
};

export const clearAllNotifications = async () => {
  if (isFirebaseEnabled) {
    // Standard batch deletion
    const querySnapshot = await getDocs(collection(db, 'notifications'));
    const batch = writeBatch(db);
    querySnapshot.docs.forEach((doc) => {
      batch.delete(doc.ref);
    });
    await batch.commit();
  } else {
    setLocalData('notifications', []);
  }
};

// ==========================================
// Dynamic Database Seed Script (Local Mode)
// ==========================================
export const seedDatabase = async (force = false) => {
  if (isFirebaseEnabled) {
    // Only seed Firebase if we have explicitly configured it or when forced
    // For safety, we check if collections are empty first
    const plansSnap = await getDocs(collection(db, 'membershipPlans'));
    if (plansSnap.empty || force) {
      console.log("⚡ Seeding Firebase Firestore...");
      // Seed plans
      const plans = [
        { name: 'Monthly Standard', price: 39, duration: 1, durationUnit: 'month', description: 'Access to gym floor and lockers.' },
        { name: 'Quarterly Power', price: 99, duration: 3, durationUnit: 'months', description: 'Standard gym floor access + 3 group classes.' },
        { name: 'Annual Elite', price: 299, duration: 12, durationUnit: 'months', description: 'All-inclusive access: SPA, VIP lockers, and personal trainer.' }
      ];
      for (const p of plans) {
        await addDoc(collection(db, 'membershipPlans'), p);
      }
    }
    return;
  }

  // Local Storage Seeding
  const hasSeeded = localStorage.getItem('gym_seeded');
  if (hasSeeded && !force) return;

  console.log("🌱 Seeding LocalStorage with premium Gym mock records...");

  // 1. Initial Membership Plans
  const plans = [
    { id: 'plan_monthly', name: 'Monthly Basic', price: 30, duration: 1, durationUnit: 'month', description: 'Full access to gym equipment & locker rooms.' },
    { id: 'plan_quarterly', name: 'Quarterly Warrior', price: 79, duration: 3, durationUnit: 'months', description: 'Gym access + 5 fitness assessment coupons + group classes.' },
    { id: 'plan_annual', name: 'Annual Beast Mode', price: 249, duration: 12, durationUnit: 'months', description: 'Full 24/7 access + free trainer guidance + premium SPA area.' }
  ];
  setLocalData('plans', plans);

  // Helper date calculations
  const today = new Date();
  const getOffsetDate = (days) => {
    const d = new Date();
    d.setDate(today.getDate() + days);
    return d.toISOString().split('T')[0];
  };

  // 2. Mock Members
  const members = [
    {
      id: 'mem_1',
      name: 'Alex Mercer',
      email: 'alex.mercer@gmail.com',
      phone: '9876543210',
      gender: 'Male',
      age: 26,
      avatar: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=200',
      planId: 'plan_quarterly',
      planName: 'Quarterly Warrior',
      startDate: getOffsetDate(-60),
      expiryDate: getOffsetDate(30),
      paymentStatus: 'Paid',
      lastAttendance: getOffsetDate(0)
    },
    {
      id: 'mem_2',
      name: 'Sarah Connor',
      email: 'sarah.c@sky.net',
      phone: '9822114400',
      gender: 'Female',
      age: 34,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
      planId: 'plan_annual',
      planName: 'Annual Beast Mode',
      startDate: getOffsetDate(-180),
      expiryDate: getOffsetDate(185),
      paymentStatus: 'Paid',
      lastAttendance: getOffsetDate(0)
    },
    {
      id: 'mem_3',
      name: 'John Miller',
      email: 'john.miller@yahoo.com',
      phone: '8877665544',
      gender: 'Male',
      age: 41,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
      planId: 'plan_monthly',
      planName: 'Monthly Basic',
      startDate: getOffsetDate(-45),
      expiryDate: getOffsetDate(-15),
      paymentStatus: 'Expired',
      lastAttendance: getOffsetDate(-17)
    },
    {
      id: 'mem_4',
      name: 'Elena Rostova',
      email: 'elena.ros@gmail.com',
      phone: '7766554433',
      gender: 'Female',
      age: 29,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
      planId: 'plan_monthly',
      planName: 'Monthly Basic',
      startDate: getOffsetDate(-5),
      expiryDate: getOffsetDate(25),
      paymentStatus: 'Paid',
      lastAttendance: getOffsetDate(-1)
    },
    {
      id: 'mem_5',
      name: 'Marcus Aurelius',
      email: 'marcus.emperor@rome.org',
      phone: '9900112233',
      gender: 'Male',
      age: 55,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
      planId: 'plan_annual',
      planName: 'Annual Beast Mode',
      startDate: getOffsetDate(-50),
      expiryDate: getOffsetDate(315),
      paymentStatus: 'Pending',
      lastAttendance: null
    }
  ];
  setLocalData('members', members);

  // 3. Mock Payments Ledger
  const payments = [
    { id: 'pay_1', memberId: 'mem_1', memberName: 'Alex Mercer', amount: 79, planId: 'plan_quarterly', planName: 'Quarterly Warrior', date: getOffsetDate(-60), method: 'Credit Card', invoiceNo: 'INV-2026-001' },
    { id: 'pay_2', memberId: 'mem_2', memberName: 'Sarah Connor', amount: 249, planId: 'plan_annual', planName: 'Annual Beast Mode', date: getOffsetDate(-180), method: 'Cash', invoiceNo: 'INV-2026-002' },
    { id: 'pay_3', memberId: 'mem_3', memberName: 'John Miller', amount: 30, planId: 'plan_monthly', planName: 'Monthly Basic', date: getOffsetDate(-45), method: 'UPI / GPay', invoiceNo: 'INV-2026-003' },
    { id: 'pay_4', memberId: 'mem_4', memberName: 'Elena Rostova', amount: 30, planId: 'plan_monthly', planName: 'Monthly Basic', date: getOffsetDate(-5), method: 'Debit Card', invoiceNo: 'INV-2026-004' }
  ];
  setLocalData('payments', payments);

  // 4. Mock Attendance records (past 5 days + today for seeded members)
  const attendance = [];
  const addAtt = (memId, name, offsetDays, status) => {
    const dateStr = getOffsetDate(offsetDays);
    attendance.push({
      id: `${memId}_${dateStr}`,
      memberId: memId,
      memberName: name,
      dateStr: dateStr,
      status: status,
      timestamp: new Date(today.getTime() + offsetDays * 86400000).toISOString()
    });
  };

  // Seed attendance history
  for (let i = -5; i <= 0; i++) {
    if (i !== -2) { // Simulate closed gym or sunday
      addAtt('mem_1', 'Alex Mercer', i, 'Present');
      addAtt('mem_2', 'Sarah Connor', i, 'Present');
      if (i <= -15) {
        addAtt('mem_3', 'John Miller', i, 'Present');
      } else {
        addAtt('mem_3', 'John Miller', i, 'Absent');
      }
      if (i >= -5) {
        addAtt('mem_4', 'Elena Rostova', i, i === -3 ? 'Absent' : 'Present');
      }
    }
  }
  setLocalData('attendance', attendance);

  // 5. Mock Inquiries
  const messages = [
    { id: 'msg_1', name: 'Tony Stark', email: 'tony@stark.com', phone: '9000000007', subject: 'Corporate Gym Memberships', message: 'Looking to enroll my design engineering team of 45 people. Do you offer corporate pricing discounts for annual packages? Thanks.', read: false, createdAt: getOffsetDate(-2) },
    { id: 'msg_2', name: 'Diana Prince', email: 'diana@amazon.org', phone: '9999988888', subject: 'Yoga Class Schedules', message: 'Hi! Could you share which certified trainers conduct the power Yoga programs on weekdays? Also, what are the morning timings?', read: true, createdAt: getOffsetDate(-5) }
  ];
  setLocalData('messages', messages);

  // 6. Mock Notifications
  const notifications = [
    { id: 'notif_1', title: 'Membership Expired', message: 'John Miller\'s Monthly Basic plan expired 15 days ago.', type: 'alert', targetId: 'mem_3', read: false, createdAt: getOffsetDate(0) },
    { id: 'notif_2', title: 'Registration Request Pending', message: 'Marcus Aurelius completed registration but payment is pending.', type: 'alert', targetId: 'mem_5', read: false, createdAt: getOffsetDate(-1) },
    { id: 'notif_3', title: 'New Site Inquiry Received', message: 'Tony Stark sent an inquiry regarding Corporate Gym Memberships.', type: 'message', read: false, createdAt: getOffsetDate(-2) }
  ];
  setLocalData('notifications', notifications);

  localStorage.setItem('gym_seeded', 'true');
  console.log("✅ LocalStorage database seeded successfully!");
};
