import React from 'react';
import { Technician, Ticket, Transcript, Call } from '../types';

interface AgentPanelProps {
  onTicketCreated: (ticket: Ticket) => void;
  onTicketResolved: (customerId: string) => void;
  onNewConnectionRequest: () => void;
  onCallStarted: () => void;
  onCallForwarded: () => void;
  onCallEnded: (transcript: Transcript[]) => void;
  technicians: Technician[];
}

const AgentPanel: React.FC<AgentPanelProps> = ({
  onTicketCreated,
  onTicketResolved,
  onNewConnectionRequest,
  onCallStarted,
  onCallForwarded,
  onCallEnded,
  technicians
}) => {
  return (
    <div className="p-4 bg-white dark:bg-slate-900 rounded shadow">
      <h2 className="font-bold mb-2">Agent Panel</h2>
      {/* Add agent controls and ticket/call actions here */}
      <div>Technicians: {technicians.map(t => t.name).join(', ')}</div>
    </div>
  );
};

export default AgentPanel;
