export interface Ticket {
  id: string;
  customerId: string;
  customerName: string;
  category: string;
  assignedTo: string;
  status: string;
  resolvedTime?: Date;
}

export interface Technician {
  id: string;
  name: string;
  skills: string[];
}

export interface CallStats {
  totalCalls: number;
  attendedCalls: number;
  missedCalls: number;
  forwardedCalls: number;
}

export interface Call {
  id: string;
  startTime: Date;
  endTime?: Date;
  status: string;
  transcript: Transcript[];
}

export interface Transcript {
  speaker: string;
  message: string;
  timestamp: Date;
}
