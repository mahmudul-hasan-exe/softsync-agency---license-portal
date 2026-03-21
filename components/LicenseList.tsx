import React, { useState } from 'react';
import { License } from '../models/types';
import { Android, Apple } from '../components/Icons';

interface Props {
 licenses: License[];
 onDelete: (id: string) => void;
 onToggleStatus: (id: string) => void;
}

const LicenseList: React.FC<Props> = ({ licenses, onDelete, onToggleStatus }) => {
 const [copiedId, setCopiedId] = useState<string | null>(null);

 const copyToClipboard = (id: string, text: string) => {
  navigator.clipboard.writeText(text);
  setCopiedId(id);
  setTimeout(() => setCopiedId(null), 2000);
 };

 if (licenses.length === 0) {
  return (
   <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-20 text-center">
    <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
     <i className="ri-information-line text-4xl text-slate-400"></i>
    </div>
    <h3 className="text-lg font-semibold text-slate-800">No licenses found</h3>
    <p className="text-slate-500 mt-1">Start by issuing your first license to a customer.</p>
   </div>
  );
 }

 return (
  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
   <div className="overflow-x-auto">
    <table className="w-full text-left">
     <thead className="bg-slate-50 border-b border-slate-200">
      <tr>
       <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Client & Package</th>
       <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Platform</th>
       <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Secret Key</th>
       <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
       <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Created At</th>
       <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
      </tr>
     </thead>
     <tbody className="divide-y divide-slate-100">
      {licenses.map((license) => (
       <tr key={license.id} className="hover:bg-slate-50 transition">
        <td className="px-6 py-4">
         <div className="font-semibold text-slate-900">{license.clientName}</div>
         <div className="space-y-1 mt-1">
          {license.androidIdentifier && (
           <div className="flex items-center gap-1">
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">PKG:</span>
            <div className="text-[10px] font-mono text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded truncate max-w-[150px]">
             {license.androidIdentifier}
            </div>
           </div>
          )}
          {license.iosIdentifier && (
           <div className="flex items-center gap-1">
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">ID:</span>
            <div className="text-[10px] font-mono text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded truncate max-w-[150px]">
             {license.iosIdentifier}
            </div>
           </div>
          )}
         </div>
        </td>
        <td className="px-6 py-4">
         <div className="flex gap-2 text-slate-400">
           {license.platform === 'android' && (
            <Android className="w-5 h-5" title="Android" />
           )}
           {license.platform === 'ios' && (
            <Apple className="w-5 h-5 fill-slate-400" title="iOS" />
           )}
          {license.platform === 'both' && (
           <i className="ri-stack-line text-xl text-blue-600" title="Universal"></i>
          )}
         </div>
        </td>
        <td className="px-6 py-4">
         <div 
          onClick={() => copyToClipboard(license.id, license.secretKey)}
          className="group relative cursor-pointer inline-flex items-center gap-2"
          title="Click to copy key"
         >
          <code className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
           {license.secretKey.substring(0, 10)}...
          </code>
          {copiedId === license.id ? (
           <i className="ri-checkbox-circle-line text-emerald-500 text-lg animate-in zoom-in duration-200"></i>
          ) : (
           <i className="ri-file-copy-line text-slate-300 group-hover:text-blue-400 opacity-0 group-hover:opacity-100 transition-all text-lg"></i>
          )}
         </div>
        </td>
        <td className="px-6 py-4">
         <button 
          onClick={() => onToggleStatus(license.id)}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition ${
           license.status === 'active' 
           ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' 
           : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
          }`}
         >
          {license.status === 'active' ? (
           <><i className="ri-checkbox-circle-line"></i> Active</>
          ) : (
           <><i className="ri-close-circle-line"></i> Suspended</>
          )}
         </button>
        </td>
        <td className="px-6 py-4 text-sm text-slate-600">
         {new Date(license.createdAt).toLocaleDateString()}
        </td>
        <td className="px-6 py-4 text-right">
         <div className="flex justify-end gap-2">
          <button 
           onClick={() => onDelete(license.id)}
           className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
           title="Revoke License"
          >
           <i className="ri-delete-bin-line text-xl"></i>
          </button>
         </div>
        </td>
       </tr>
      ))}
     </tbody>
    </table>
   </div>
  </div>
 );
};

export default LicenseList;
