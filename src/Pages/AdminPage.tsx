// import { useState, useRef, useCallback } from 'react';
// import * as XLSX from 'xlsx';
// import {
//   Upload, FileSpreadsheet, CheckCircle, AlertCircle,
//   Clock, Package, TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp, RefreshCw
// } from 'lucide-react';
// import Header from '../components/Header';
// //import { supabase, Product, PriceUpdateLog } from '../lib/supabase';

// type ParsedRow = {
//   id?: string;
//   name: string;
//   price: number;
//   originalPrice?: number;
// //  matched?: Product;
//   status: 'matched' | 'not_found' | 'invalid';
// };

// type UpdateResult = {
//   success: boolean;
//   updated: number;
//   failed: number;
//  // changes: PriceUpdateLog['changes'];
// };

// export default function AdminPage() {
//   const [dragOver, setDragOver] = useState(false);
//   const [fileName, setFileName] = useState('');
//   const [parsedRows, setParsedRows] = useState<ParsedRow[]>([]);
//   const [uploading, setUploading] = useState(false);
//   const [updateResult, setUpdateResult] = useState<UpdateResult | null>(null);
// //  const [logs, setLogs] = useState<PriceUpdateLog[]>([]);
//   const [logsExpanded, setLogsExpanded] = useState(false);
//   const [logsLoading, setLogsLoading] = useState(false);
//   const [step, setStep] = useState<'upload' | 'preview' | 'done'>('upload');
//   const fileRef = useRef<HTMLInputElement>(null);

//   const fetchLogs = useCallback(async () => {
//     setLogsLoading(true);
//     const { data } = await supabase
//       .from('price_update_logs')
//       .select('*')
//       .order('created_at', { ascending: false })
//       .limit(10);
//     setLogs((data as PriceUpdateLog[]) || []);
//     setLogsLoading(false);
//   }, []);

//   const processFile = async (file: File) => {
//     if (!file.name.match(/\.(xlsx|xls|csv)$/i)) {
//       alert('Please upload a valid Excel (.xlsx, .xls) or CSV file.');
//       return;
//     }
//     setFileName(file.name);
//     const buffer = await file.arrayBuffer();
//     const workbook = XLSX.read(buffer, { type: 'array' });
//     const sheet = workbook.Sheets[workbook.SheetNames[0]];
//     const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);

//     const { data: products } = await supabase.from('products').select('*');
//     const productList = (products as Product[]) || [];

//     const rows: ParsedRow[] = rawRows.map((row) => {
//       const rawName = String(row['name'] || row['Name'] || row['Product Name'] || row['product_name'] || '').trim();
//       const rawPrice = parseFloat(String(row['price'] || row['Price'] || row['new_price'] || row['New Price'] || '0'));
//       const rawOriginal = parseFloat(String(row['original_price'] || row['Original Price'] || row['mrp'] || row['MRP'] || '0'));
//       const rawId = String(row['id'] || row['ID'] || row['product_id'] || '').trim();

//       if (!rawName || isNaN(rawPrice) || rawPrice <= 0) {
//         return { name: rawName || 'Unknown', price: rawPrice, status: 'invalid' };
//       }

//       const matched = rawId
//         ? productList.find(p => p.id === rawId)
//         : productList.find(p => p.name.toLowerCase() === rawName.toLowerCase());

//       return {
//         id: rawId || matched?.id,
//         name: rawName,
//         price: rawPrice,
//         originalPrice: rawOriginal > 0 ? rawOriginal : undefined,
//         matched,
//         status: matched ? 'matched' : 'not_found',
//       };
//     });

//     setParsedRows(rows);
//     setStep('preview');
//   };

//   const handleDrop = useCallback((e: React.DragEvent) => {
//     e.preventDefault();
//     setDragOver(false);
//     const file = e.dataTransfer.files[0];
//     if (file) processFile(file);
//   }, []);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) processFile(file);
//   };

//   const applyUpdates = async () => {
//     const toUpdate = parsedRows.filter(r => r.status === 'matched');
//     if (!toUpdate.length) return;
//     setUploading(true);

//     const changes: PriceUpdateLog['changes'] = [];
//     let updated = 0;
//     let failed = 0;

//     for (const row of toUpdate) {
//       if (!row.matched) continue;
//       const updateData: Partial<Product> = {
//         price: row.price,
//         updated_at: new Date().toISOString(),
//       };
//       if (row.originalPrice) updateData.original_price = row.originalPrice;

//       const { error } = await supabase
//         .from('products')
//         .update(updateData)
//         .eq('id', row.matched.id);

//       if (error) {
//         failed++;
//       } else {
//         updated++;
//         changes.push({
//           product_id: row.matched.id,
//           name: row.matched.name,
//           old_price: row.matched.price,
//           new_price: row.price,
//         });
//       }
//     }

//     await supabase.from('price_update_logs').insert({
//       updated_by: 'Admin',
//       filename: fileName,
//       products_updated: updated,
//       changes,
//     });

//     setUpdateResult({ success: true, updated, failed, changes });
//     setStep('done');
//     setUploading(false);
//   };

//   const reset = () => {
//     setStep('upload');
//     setFileName('');
//     setParsedRows([]);
//     setUpdateResult(null);
//     if (fileRef.current) fileRef.current.value = '';
//   };

//   const matchedCount = parsedRows.filter(r => r.status === 'matched').length;
//   const notFoundCount = parsedRows.filter(r => r.status === 'not_found').length;
//   const invalidCount = parsedRows.filter(r => r.status === 'invalid').length;

//   return (
//     <div className="min-h-screen bg-[#f5faf5]">
//       <Header showCart={false} showBell={false} />

//       <div className="max-w-2xl mx-auto px-4 py-6">
//         <div className="mb-6">
//           <h1 className="text-2xl font-bold text-gray-800">Price Management</h1>
//           <p className="text-sm text-gray-500 mt-1">Upload an Excel file to bulk update product prices</p>
//         </div>

//         {/* Excel Format Guide */}
//         <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-5">
//           <div className="flex items-center gap-2 mb-3">
//             <FileSpreadsheet size={18} className="text-[#2d7a2d]" />
//             <span className="font-semibold text-gray-700 text-sm">Expected Excel Format</span>
//           </div>
//           <div className="overflow-x-auto rounded-xl border border-gray-100">
//             <table className="text-xs w-full">
//               <thead className="bg-[#f0f9f0]">
//                 <tr>
//                   {['name', 'price', 'original_price (optional)', 'id (optional)'].map(h => (
//                     <th key={h} className="px-3 py-2 text-left text-[#2d7a2d] font-semibold">{h}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr className="border-t border-gray-100">
//                   <td className="px-3 py-2 text-gray-600">Chicken (Skinless)</td>
//                   <td className="px-3 py-2 text-gray-600">159</td>
//                   <td className="px-3 py-2 text-gray-600">199</td>
//                   <td className="px-3 py-2 text-gray-400">uuid or blank</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {step === 'upload' && (
//           <div
//             onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
//             onDragLeave={() => setDragOver(false)}
//             onDrop={handleDrop}
//             onClick={() => fileRef.current?.click()}
//             className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-200 p-10 flex flex-col items-center gap-4
//               ${dragOver ? 'border-[#4CAF50] bg-[#f0faf0] scale-[1.01]' : 'border-gray-200 bg-white hover:border-[#4CAF50] hover:bg-[#f9fdf9]'}`}
//           >
//             <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${dragOver ? 'bg-[#e8f5e9]' : 'bg-[#f0f9f0]'}`}>
//               <Upload size={28} className="text-[#2d7a2d]" />
//             </div>
//             <div className="text-center">
//               <p className="font-semibold text-gray-700">Drop your Excel file here</p>
//               <p className="text-sm text-gray-400 mt-1">or click to browse — .xlsx, .xls, .csv</p>
//             </div>
//             <input
//               ref={fileRef}
//               type="file"
//               accept=".xlsx,.xls,.csv"
//               className="hidden"
//               onChange={handleFileChange}
//             />
//           </div>
//         )}

//         {step === 'preview' && (
//           <div className="space-y-4">
//             {/* Summary chips */}
//             <div className="flex flex-wrap gap-2">
//               <div className="flex items-center gap-1.5 bg-[#e8f5e9] text-[#2d7a2d] rounded-full px-3 py-1.5 text-sm font-medium">
//                 <CheckCircle size={14} />
//                 {matchedCount} matched
//               </div>
//               {notFoundCount > 0 && (
//                 <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 rounded-full px-3 py-1.5 text-sm font-medium">
//                   <AlertCircle size={14} />
//                   {notFoundCount} not found
//                 </div>
//               )}
//               {invalidCount > 0 && (
//                 <div className="flex items-center gap-1.5 bg-red-50 text-red-600 rounded-full px-3 py-1.5 text-sm font-medium">
//                   <AlertCircle size={14} />
//                   {invalidCount} invalid
//                 </div>
//               )}
//               <div className="ml-auto text-xs text-gray-400 flex items-center">{fileName}</div>
//             </div>

//             {/* Preview table */}
//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
//               <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
//                 <Package size={16} className="text-[#2d7a2d]" />
//                 <span className="font-semibold text-gray-700 text-sm">Preview Changes</span>
//               </div>
//               <div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
//                 {parsedRows.map((row, i) => (
//                   <div key={i} className="px-4 py-3 flex items-center gap-3">
//                     <div className={`w-2 h-2 rounded-full flex-shrink-0 ${row.status === 'matched' ? 'bg-[#4CAF50]' : row.status === 'not_found' ? 'bg-amber-400' : 'bg-red-400'}`} />
//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm font-medium text-gray-700 truncate">{row.name}</p>
//                       {row.matched && (
//                         <p className="text-xs text-gray-400">{row.matched.weight} · {row.matched.category}</p>
//                       )}
//                       {row.status === 'not_found' && <p className="text-xs text-amber-500">Product not found in catalog</p>}
//                       {row.status === 'invalid' && <p className="text-xs text-red-400">Invalid row — missing name or price</p>}
//                     </div>
//                     {row.status === 'matched' && row.matched && (
//                       <div className="flex items-center gap-2 text-sm">
//                         <span className="text-gray-400 line-through">₹{row.matched.price}</span>
//                         <span className="text-[#2d7a2d] font-bold">₹{row.price}</span>
//                         {row.price > row.matched.price ? (
//                           <TrendingUp size={14} className="text-red-400" />
//                         ) : row.price < row.matched.price ? (
//                           <TrendingDown size={14} className="text-[#4CAF50]" />
//                         ) : (
//                           <Minus size={14} className="text-gray-300" />
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="flex gap-3">
//               <button
//                 onClick={reset}
//                 className="flex-1 py-3 rounded-2xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={applyUpdates}
//                 disabled={uploading || matchedCount === 0}
//                 className="flex-1 py-3 rounded-2xl bg-[#2d7a2d] text-white font-semibold hover:bg-[#246024] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//               >
//                 {uploading ? (
//                   <><RefreshCw size={16} className="animate-spin" /> Updating...</>
//                 ) : (
//                   `Apply ${matchedCount} Price Update${matchedCount !== 1 ? 's' : ''}`
//                 )}
//               </button>
//             </div>
//           </div>
//         )}

//         {step === 'done' && updateResult && (
//           <div className="space-y-4">
//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
//               <div className="w-16 h-16 bg-[#e8f5e9] rounded-full flex items-center justify-center mx-auto mb-4">
//                 <CheckCircle size={32} className="text-[#2d7a2d]" />
//               </div>
//               <h2 className="text-xl font-bold text-gray-800">Prices Updated!</h2>
//               <p className="text-gray-500 text-sm mt-1">
//                 {updateResult.updated} product{updateResult.updated !== 1 ? 's' : ''} updated successfully
//                 {updateResult.failed > 0 && `, ${updateResult.failed} failed`}
//               </p>

//               <div className="mt-5 space-y-2 text-left">
//                 {updateResult.changes.map((c, i) => (
//                   <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
//                     <span className="text-sm text-gray-700">{c.name}</span>
//                     <div className="flex items-center gap-2 text-sm">
//                       <span className="text-gray-400 line-through">₹{c.old_price}</span>
//                       <span className="text-[#2d7a2d] font-bold">₹{c.new_price}</span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <button
//               onClick={reset}
//               className="w-full py-3 rounded-2xl bg-[#2d7a2d] text-white font-semibold hover:bg-[#246024] transition-colors"
//             >
//               Upload Another File
//             </button>
//           </div>
//         )}

//         {/* Update History */}
//         <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
//           <button
//             onClick={() => { setLogsExpanded(!logsExpanded); if (!logsExpanded && !logs.length) fetchLogs(); }}
//             className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
//           >
//             <div className="flex items-center gap-2">
//               <Clock size={16} className="text-[#2d7a2d]" />
//               <span className="font-semibold text-gray-700 text-sm">Update History</span>
//             </div>
//             {logsExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
//           </button>
//           {logsExpanded && (
//             <div className="border-t border-gray-100">
//               {logsLoading ? (
//                 <div className="p-6 text-center text-gray-400 text-sm">Loading...</div>
//               ) : logs.length === 0 ? (
//                 <div className="p-6 text-center text-gray-400 text-sm">No updates yet</div>
//               ) : (
//                 <div className="divide-y divide-gray-50">
//                   {logs.map(log => (
//                     <div key={log.id} className="px-4 py-3">
//                       <div className="flex items-center justify-between mb-1">
//                         <span className="text-sm font-medium text-gray-700">{log.filename}</span>
//                         <span className="text-xs text-gray-400">
//                           {new Date(log.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
//                         </span>
//                       </div>
//                       <p className="text-xs text-gray-500">
//                         {log.products_updated} products updated by {log.updated_by}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
