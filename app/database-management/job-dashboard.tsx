"use client";

import { useState } from "react";

const jobs = [
  { name: "Pump inspection", ref: "1042", owner: "Service", done: false },
  { name: "Filter delivery", ref: "1043", owner: "Dispatch", done: true },
  { name: "Site survey", ref: "1044", owner: "Sales", done: false },
  { name: "Valve replacement", ref: "1045", owner: "Service", done: false },
];

export function JobDashboard() {
  const [rows, setRows] = useState(jobs);
  const [openOnly, setOpenOnly] = useState(false);
  const open = rows.filter((job) => !job.done);

  return (
    <section aria-label="Interactive sample dashboard" className="min-w-0 overflow-hidden rounded-2xl border border-[#c5cfc6] bg-white text-base">
      <div className="bg-[#153f35] px-4 py-5 text-white sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-x-3">
          <h2 className="!text-2xl !tracking-tight !text-inherit">Work orders</h2>
          <span className="text-[15px] text-[#ffcfac]">Interactive example</span>
        </div>
        <p aria-live="polite" className="mt-4 tabular-nums">{open.length} open · {rows.length - open.length} completed</p>
        <div aria-hidden="true" className="mt-2 flex gap-1">
          {rows.map((job) => <span key={job.ref} className={`h-2 flex-1 ${job.done ? "bg-[#ffad78]" : "bg-[#62877b]"}`} />)}
        </div>
      </div>
      <div className="px-4 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-x-3 py-2">
          <button type="button" aria-pressed={openOnly} onClick={() => setOpenOnly(!openOnly)} className="min-h-11 cursor-pointer rounded-md border border-[#8c9f94] px-3 text-[15px] hover:border-black aria-pressed:bg-[#153f35] aria-pressed:text-white">Open only</button>
          <button type="button" className="min-h-11 cursor-pointer text-[15px] text-[#993419] underline underline-offset-4" onClick={() => { setRows(jobs); setOpenOnly(false); }}>Reset</button>
        </div>
        <ul>
          {(openOnly ? open : rows).map((job) => (
            <li key={job.ref} className="flex flex-wrap items-center justify-between gap-x-2 border-t border-black/15 py-3">
              <div><strong>{job.name}</strong><p className="text-[15px] text-[#505951]">#{job.ref} · {job.owner}</p></div>
              <label className="flex min-h-11 cursor-pointer items-center gap-2 text-[15px]">
                <input type="checkbox" className="size-5 accent-[#153f35]" checked={job.done} aria-label={job.name + " completed"}
                  onChange={() => setRows(rows.map((row) => row.ref === job.ref ? { ...row, done: !row.done } : row))} />
                Done
              </label>
            </li>
          ))}
        </ul>
        {openOnly && !open.length && <p className="py-5">All jobs are complete. Turn off the filter to view them.</p>}
      </div>
      <p className="bg-[#e8eee8] px-4 py-4 text-[15px] sm:px-7">Tick a job to update the totals. These sample records reset when you reload the page.</p>
    </section>
  );
}
