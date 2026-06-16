import React, { useState } from 'react';
import { KiwiRecord, SWEETNESS_CONFIGS } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Trash2, 
  ArrowUpDown, 
  Download, 
  RefreshCcw,
  Calendar,
  Layers,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface MeasurementTableProps {
  records: KiwiRecord[];
  onDeleteRecord: (id: number) => void;
  onResetRecords: () => void;
}

export function MeasurementTable({ 
  records, 
  onDeleteRecord, 
  onResetRecords
}: MeasurementTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sweetnessFilter, setSweetnessFilter] = useState<string>('Semua');
  const [sortField, setSortField] = useState<'id' | 'timestamp' | 'brix'>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Handler for custom sorting
  const handleSort = (field: 'id' | 'timestamp' | 'brix') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  // Filter & Search logic
  const filteredRecords = records.filter(record => {
    const matchesSearch = record.timestamp.includes(searchTerm) || 
                          record.brix.toString().includes(searchTerm) ||
                          record.sweetness.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSweetness = sweetnessFilter === 'Semua' || record.sweetness === sweetnessFilter;

    return matchesSearch && matchesSweetness;
  });

  // Sorting calculation
  const sortedRecords = [...filteredRecords].sort((a, b) => {
    let comparator = 0;
    if (sortField === 'timestamp') {
      comparator = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
    } else if (sortField === 'brix') {
      comparator = a.brix - b.brix;
    } else {
      comparator = a.id - b.id;
    }
    return sortOrder === 'asc' ? comparator : -comparator;
  });

  // Paginated items
  const totalPages = Math.ceil(sortedRecords.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRecords = sortedRecords.slice(startIndex, startIndex + itemsPerPage);

  // Sync page index
  if (currentPage > totalPages) {
    setCurrentPage(totalPages);
  }

  // Export CSV without variety and weight
  const exportToCSV = () => {
    const headers = 'NO,WAKTU PENGUKURAN,TINGKAT KEMANISAN,NILAI BRIX (Bx)\n';
    const csvContent = records.map(r => 
      `${r.id},"${r.timestamp}","${r.sweetness}",${r.brix}`
    ).join('\n');
    
    const blob = new Blob([headers + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `riwayat_pakar_kiwi_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
      className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl"
    >
      {/* Table Head Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight font-sans">
            Tabel Riwayat Pengukuran
          </h4>
          <p className="text-[11px] text-slate-500 font-sans mt-0.5">
            Menampilkan data brix terbaru serta penggolongan kemanisan kiwi
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Export to CSV */}
          <button
            onClick={exportToCSV}
            className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 hover:text-slate-900 border border-slate-250 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
            title="Unduh seluruh data sebagai CSV"
          >
            <Download className="w-3.5 h-3.5" />
            Ekspor CSV
          </button>

          {/* Reset button */}
          <button
            onClick={onResetRecords}
            className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 hover:text-slate-900 border border-slate-250 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
            title="Reset data ke bawaan"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            Reset Data
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-4 p-3 bg-slate-50/50 border border-slate-200 rounded-xl">
        {/* Search input field */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-3.5 h-3.5" />
          </span>
          <input
            type="text"
            placeholder="Cari brix, waktu, dll..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-white text-xs text-slate-800 border border-slate-200 focus:border-emerald-500 focus:outline-none placeholder-slate-400 transition-all font-sans"
          />
        </div>

        {/* Sweetness Filter drop down */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap uppercase font-bold">Brix:</span>
          <select
            value={sweetnessFilter}
            onChange={(e) => setSweetnessFilter(e.target.value)}
            className="w-full px-2 py-1.5 rounded-lg bg-white text-xs text-slate-800 border border-slate-200 focus:border-emerald-500 focus:outline-none transition-all font-sans cursor-pointer"
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Sangat Asam">Sangat Asam</option>
            <option value="Asam">Asam</option>
            <option value="Manis">Manis</option>
            <option value="Sangat Manis">Sangat Manis</option>
          </select>
        </div>

        {/* Quick details counter */}
        <div className="flex items-center justify-end text-[11px] font-mono text-slate-500 font-bold pr-1">
          <span>{filteredRecords.length} / {records.length} Item Sesuai</span>
        </div>
      </div>

      {/* Styled Grid/Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white/40">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 font-mono text-[10px] text-slate-500 font-bold uppercase select-none">
              <th 
                onClick={() => handleSort('id')}
                className="py-3 px-4 text-center cursor-pointer hover:bg-slate-100 transition-all w-16"
              >
                <div className="flex items-center justify-center gap-1.5">
                  NO
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th 
                onClick={() => handleSort('timestamp')}
                className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-all"
              >
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  WAKTU PENGUKURAN
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3 px-4">
                <div className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-slate-400" />
                  TINGKAT KEMANISAN
                </div>
              </th>
              <th 
                onClick={() => handleSort('brix')}
                className="py-3 px-4 cursor-pointer hover:bg-slate-100 transition-all text-right w-44"
              >
                <div className="flex items-center justify-end gap-1.5">
                  NILAI BRIX (°Bx)
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3 px-4 text-center w-20">AKSI</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-slate-150">
            <AnimatePresence mode="popLayout">
              {paginatedRecords.length > 0 ? (
                paginatedRecords.map((record) => {
                  const sweetnessConfig = SWEETNESS_CONFIGS[record.sweetness];
                  return (
                    <motion.tr
                      key={record.id}
                      initial={{ opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white/40 hover:bg-slate-50/50 transition-all text-slate-700 font-sans"
                    >
                      {/* ID Row */}
                      <td className="py-3 px-4 text-center font-mono font-bold text-slate-450">
                        {record.id}
                      </td>

                      {/* Timestamp Row */}
                      <td className="py-3 px-4 font-mono text-slate-500 font-medium">
                        {record.timestamp}
                      </td>

                      {/* Sweetness label */}
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${sweetnessConfig.badgeClass}`}>
                          {record.sweetness}
                        </span>
                      </td>

                      {/* Brix Value Row */}
                      <td 
                        className="py-3 px-4 text-right font-mono font-black text-sm tracking-tight"
                        style={{ color: sweetnessConfig.color }}
                      >
                        {record.brix} °Bx
                      </td>

                      {/* Delete action row */}
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => onDeleteRecord(record.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all border border-transparent hover:border-rose-200 cursor-pointer"
                          title="Hapus rekaman data ini"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })
              ) : (
                <tr className="bg-transparent">
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center space-y-2">
                       <span className="text-2xl">🔍</span>
                       <span className="text-xs font-bold text-slate-600">Tidak Ada Data Pengukuran Sesuai Filter</span>
                       <button
                         onClick={() => {
                           setSearchTerm('');
                           setSweetnessFilter('Semua');
                         }}
                         className="text-[11px] text-emerald-600 hover:underline font-bold mt-1 cursor-pointer"
                       >
                         Reset Filter
                       </button>
                    </div>
                  </td>
                </tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Pagination Buttons */}
      <div className="flex items-center justify-between border-t border-slate-200 mt-4 pt-4">
        <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">
          Halaman {currentPage} dari {totalPages} ({filteredRecords.length} item)
        </span>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`p-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs transition-all ${
              currentPage === 1 
                ? 'opacity-45 cursor-not-allowed text-slate-350 bg-slate-100' 
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <span className="px-3 py-1 font-mono text-xs font-black text-slate-600 bg-slate-50 border border-slate-200 rounded-lg">
            {currentPage}
          </span>

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`p-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs transition-all ${
              currentPage === totalPages 
                ? 'opacity-45 cursor-not-allowed text-slate-350 bg-slate-100' 
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
