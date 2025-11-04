
import React, { useState, useRef, useCallback } from 'react';
import { connectToLiveAgentOllama } from './services/ollamaService';
import { synthesizeSpeech } from './services/ttsService';
import { transcribeSpeech } from './services/sttService';

interface Message {
	id: string;
	role: 'user' | 'agent';
	text: string;
}

const App: React.FC = () => {
	const [messages, setMessages] = useState<Message[]>([]);
	const [callActive, setCallActive] = useState(false);
	const [userInput, setUserInput] = useState('');
	const [agentAudioUrl, setAgentAudioUrl] = useState('');
	const [loading, setLoading] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const handleStartCall = () => {
		setCallActive(true);
		setMessages([{ id: 'welcome', role: 'agent', text: 'Hello! You are connected to the TelecomCare open-source agent.' }]);
	};

	const handleEndCall = () => {
		setCallActive(false);
		setMessages([]);
		setAgentAudioUrl('');
	};

	const handleSend = async () => {
		if (!userInput.trim()) return;
		setLoading(true);
		setMessages(prev => [...prev, { id: `user-${Date.now()}`, role: 'user', text: userInput }]);
		try {
			// Use Ollama for agent response
			const agentText = await connectToLiveAgentOllama(userInput);
			setMessages(prev => [...prev, { id: `agent-${Date.now()}`, role: 'agent', text: agentText }]);
			// Synthesize agent response to audio
			const ttsUrl = await synthesizeSpeech(agentText);
			setAgentAudioUrl(ttsUrl);
		} catch (err) {
			setMessages(prev => [...prev, { id: `error-${Date.now()}`, role: 'agent', text: 'Error: ' + (err as Error).message }]);
		}
		setUserInput('');
		setLoading(false);
	};

	const handleTranscribe = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setLoading(true);
		try {
			const transcript = await transcribeSpeech(file);
			setUserInput(transcript);
		} catch (err) {
			setMessages(prev => [...prev, { id: `error-${Date.now()}`, role: 'agent', text: 'STT Error: ' + (err as Error).message }]);
		}
		setLoading(false);
	};

	return (
		<div style={{ maxWidth: 600, margin: '40px auto', padding: 24, background: '#f8f8ff', borderRadius: 8 }}>
			<h2>TelecomCare Open-Source Voice Agent</h2>
			{!callActive ? (
				<button onClick={handleStartCall} style={{ padding: '8px 16px', marginBottom: 24 }}>Start Call</button>
			) : (
				<button onClick={handleEndCall} style={{ padding: '8px 16px', marginBottom: 24 }}>End Call</button>
			)}
			{callActive && (
				<>
					<div style={{ marginBottom: 16 }}>
						<input
							type="file"
							accept="audio/*"
							ref={fileInputRef}
							onChange={handleTranscribe}
							style={{ marginBottom: 8 }}
						/>
						<span style={{ marginLeft: 8 }}>Upload audio for STT</span>
					</div>
					<textarea
						value={userInput}
						onChange={e => setUserInput(e.target.value)}
						rows={3}
						style={{ width: '100%', marginBottom: 16 }}
						placeholder="Type or transcribe your message..."
					/>
					<button onClick={handleSend} disabled={loading || !userInput} style={{ padding: '8px 16px' }}>
						{loading ? 'Processing...' : 'Send'}
					</button>
					<div style={{ marginTop: 24 }}>
						{messages.map(msg => (
							<div key={msg.id} style={{ marginBottom: 12, textAlign: msg.role === 'user' ? 'right' : 'left' }}>
								<span style={{ fontWeight: msg.role === 'agent' ? 'bold' : 'normal' }}>{msg.role === 'user' ? 'You' : 'Agent'}:</span> {msg.text}
							</div>
						))}
						{agentAudioUrl && (
							<audio controls src={agentAudioUrl} style={{ width: '100%' }} />
						)}
					</div>
				</>
			)}
		</div>
	);
};

export default App;
