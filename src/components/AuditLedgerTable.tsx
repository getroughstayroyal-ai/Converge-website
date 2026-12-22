import React from 'react';
import { INTEGRATION_LEDGER, STATUS_TEXT_CLASS } from '../data/convergeCatalog';

type AuditLedgerRow = (typeof INTEGRATION_LEDGER)[number];

interface AuditLedgerTableProps {
  rows: AuditLedgerRow[];
  systemHeader?: string;
  statusHeader?: string;
  detailHeader?: string;
}

export const AuditLedgerTable: React.FC<AuditLedgerTableProps> = ({
  rows,
  systemHeader = 'System / Integration',
  statusHeader = 'Current Status',
  detailHeader = 'Notes',
}) => {
  return (
    <div className="min-w-0">
      {/* Stacked Cards on Narrow & Medium Screens (< 1280px with sidebar, clean no-scroll fit) */}
      <div className="divide-y divide-white/10 xl:hidden">
        {rows.map((row) => (
          <article key={row.system} className="space-y-2 px-5 py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="min-w-0 break-words font-display text-base font-bold text-white">
                {row.system}
              </h3>
              <span
                className={`text-sm font-semibold break-words ${STATUS_TEXT_CLASS[row.status]}`}
              >
                {row.status}
              </span>
            </div>
            <p className="text-sm text-slate-300">
              <span className="font-semibold text-slate-400">Category:</span> {row.category}
            </p>
            <p className="text-sm leading-relaxed text-slate-200 break-words">{row.detail}</p>
          </article>
        ))}
      </div>

      {/* Full Wrapping Table on Wide Desktop Screens (no horizontal overflow) */}
      <div className="hidden xl:block">
        <table className="w-full table-fixed text-left text-sm">
          <thead>
            <tr className="border-b border-white/15 text-slate-300">
              <th className="w-[24%] px-5 py-3.5 font-semibold">{systemHeader}</th>
              <th className="w-[16%] px-4 py-3.5 font-semibold">Category</th>
              <th className="w-[22%] px-4 py-3.5 font-semibold">{statusHeader}</th>
              <th className="w-[38%] px-5 py-3.5 font-semibold">{detailHeader}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((row) => (
              <tr key={row.system} className="align-top hover:bg-white/[0.02]">
                <td className="break-words px-5 py-4 font-semibold text-white">{row.system}</td>
                <td className="break-words px-4 py-4 text-slate-300">{row.category}</td>
                <td
                  className={`break-words px-4 py-4 font-semibold ${STATUS_TEXT_CLASS[row.status]}`}
                >
                  {row.status}
                </td>
                <td className="break-words px-5 py-4 leading-relaxed text-slate-200">
                  {row.detail}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
