import React from "react";

interface CallControlsProps {
  callStatus: string;
  onStartCall: () => void;
}

const CallControls: React.FC<CallControlsProps> = ({ callStatus, onStartCall }) => (
  <div>
    <button onClick={onStartCall} disabled={callStatus === "Connecting..." || callStatus === "Connected"}>
      {callStatus === "Idle" ? "Start Call" : callStatus}
    </button>
  </div>
);

export default CallControls;
