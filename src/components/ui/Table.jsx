import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';

const Table = ({ 
  columns, 
  data, 
  loading, 
  searchPlaceholder = "Search records...", 
  searchKeys = [], 
  filterKey,
  filterOptions = [],
  actions
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter and Search logic
  const filteredData = data.filter(item => {
    // 1. Dropdown Status Filter
    if (filterKey && selectedFilter !== 'All') {
      if (item[filterKey] !== selectedFilter) return false;
    }
    
    // 2. Search Text Query
    if (searchTerm.trim() !== '' && searchKeys.length > 0) {
      const match = searchKeys.some(key => {
        const val = item[key];
        if (!val) return false;
        return val.toString().toLowerCase().includes(searchTerm.toLowerCase());
      });
      if (!match) return false;
    }
    
    return true;
  });

  // Pagination bounds
  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Reset pagination on search/filter changes
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (e) => {
    setSelectedFilter(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4">
      {/* Search & Filter Top Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        {searchKeys.length > 0 && (
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder={searchPlaceholder} 
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gym-dark-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"
            />
          </div>
        )}

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          {filterKey && filterOptions.length > 0 && (
            <select
              value={selectedFilter}
              onChange={handleFilterChange}
              className="w-full sm:w-auto px-3.5 py-2 bg-white dark:bg-gym-dark-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all cursor-pointer"
            >
              <option value="All">All Statuses</option>
              {filterOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          )}

          {actions && <div className="flex-shrink-0">{actions}</div>}
        </div>
      </div>

      {/* Main Table Structure */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-gym-dark-900 shadow-md">
        
        {/* Loading Skeleton Mode */}
        {loading ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/40 p-4 space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between py-2 animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <div className="space-y-2">
                    <div className="w-32 h-4 rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="w-20 h-3 rounded bg-slate-200 dark:bg-slate-800" />
                  </div>
                </div>
                <div className="w-16 h-6 rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            ))}
          </div>
        ) : paginatedData.length === 0 ? (
          /* Empty Database State */
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="p-4 bg-slate-50 dark:bg-gym-dark-950 rounded-full text-slate-400 mb-4 animate-bounce">
              <Inbox className="w-10 h-10" />
            </div>
            <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 font-display">No Records Found</h4>
            <p className="text-sm text-slate-400 max-w-xs mt-1">
              Try adjusting your active search filters or add a new record to get started.
            </p>
          </div>
        ) : (
          /* Responsive Table Container */
          <div>
            {/* Desktop Table View */}
            <table className="hidden md:table w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-gym-dark-950 border-b border-slate-200/60 dark:border-slate-800/50">
                  {columns.map((col, idx) => (
                    <th 
                      key={idx} 
                      className={`px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ${col.className || ''}`}
                    >
                      {col.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/30">
                {paginatedData.map((item, rowIdx) => (
                  <tr 
                    key={item.id || rowIdx}
                    className="hover:bg-slate-50/50 dark:hover:bg-gym-dark-800/20 transition-colors"
                  >
                    {columns.map((col, colIdx) => (
                      <td 
                        key={colIdx} 
                        className={`px-6 py-4.5 text-sm text-slate-900 dark:text-slate-100 ${col.className || ''}`}
                      >
                        {col.cell ? col.cell(item) : item[col.accessor]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile Touch-Friendly Card List View */}
            <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800/30">
              {paginatedData.map((item, rowIdx) => (
                <div 
                  key={item.id || rowIdx}
                  className="p-5 hover:bg-slate-50/50 dark:hover:bg-gym-dark-800/20 transition-colors space-y-3"
                >
                  {columns.map((col, colIdx) => {
                    // Skip render if it's the actions column to render last as absolute utility buttons
                    if (col.header === "Actions" || col.header === "Action") return null;
                    return (
                      <div key={colIdx} className="flex justify-between items-start gap-4">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
                          {col.header}
                        </span>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200 text-right">
                          {col.cell ? col.cell(item) : item[col.accessor]}
                        </span>
                      </div>
                    );
                  })}
                  
                  {/* Actions Column (Rendered at the bottom of the card) */}
                  {columns.some(col => col.header === "Actions" || col.header === "Action") && (
                    <div className="flex items-center justify-end border-t border-slate-100 dark:border-slate-800/40 pt-3 mt-1 gap-2">
                      {columns.find(col => col.header === "Actions" || col.header === "Action")?.cell(item)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pagination Footer controls */}
      {filteredData.length > itemsPerPage && (
        <div className="flex items-center justify-between px-2 pt-1">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Showing <strong className="font-semibold text-slate-800 dark:text-slate-200">{startIndex + 1}</strong> to{' '}
            <strong className="font-semibold text-slate-800 dark:text-slate-200">
              {Math.min(startIndex + itemsPerPage, filteredData.length)}
            </strong> of{' '}
            <strong className="font-semibold text-slate-800 dark:text-slate-200">{filteredData.length}</strong> entries
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1.5 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500 dark:text-slate-400 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-gym-dark-800 transition-colors"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>
            
            <div className="flex items-center gap-1">
              {[...Array(totalPages)].map((_, i) => {
                const p = i + 1;
                return (
                  <button
                    key={p}
                    onClick={() => handlePageChange(p)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                      currentPage === p
                        ? 'bg-primary-600 text-white shadow-md shadow-primary-500/10'
                        : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-gym-dark-800'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1.5 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500 dark:text-slate-400 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-gym-dark-800 transition-colors"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Table;
