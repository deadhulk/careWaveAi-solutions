import React from 'react';
import { Ticket, Technician, CallStats, Call } from '../types';

interface DashboardPanelProps {
  tickets: Ticket[];
  technicians: Technician[];
  autoResolvedCount: number;
  newConnectionRequests: number;
  callStats: CallStats;
  calls: Call[];
}

const DashboardPanel: React.FC<DashboardPanelProps> = ({
  tickets,
  technicians,
  autoResolvedCount,
  newConnectionRequests,
  callStats,
  calls
}) => {
  return (
    <div className="p-4 bg-white dark:bg-slate-900 rounded shadow">
      <h2 className="font-bold mb-2">Dashboard Panel</h2>
      {/* Add dashboard metrics, ticket list, call stats, etc. here */}
      <div>Total Tickets: {tickets.length}</div>
      <div>Auto Resolved: {autoResolvedCount}</div>
      <div>New Connections: {newConnectionRequests}</div>
      <div>Total Calls: {callStats.totalCalls}</div>
    </div>
  );
};

export default DashboardPanel;
