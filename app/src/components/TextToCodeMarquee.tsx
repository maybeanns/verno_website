import React, { useEffect, useState } from 'react';

interface TextToCodeMarqueeProps {
    sentence?: string;
    codeLine?: string;
    backgroundColor?: string;
}

const TextToCodeMarquee: React.FC<TextToCodeMarqueeProps> = ({
    sentence = "Can you check in with them and see if the notes from yesterday's meeting were sent out, or if they're still waiting on something?",
    codeLine = 'def check_meeting_notes():  team = get_team_contacts()  notes = fetch_notes("yesterday")  if notes.status == "sent": return True  else: notify_team(team, "Notes pending")  return False',
    backgroundColor = '#ffffff',
}) => {
    const [waveformBars, setWaveformBars] = useState<number[]>([]);

    useEffect(() => {
        const gen = () => setWaveformBars(Array.from({ length: 18 }, () => Math.random() * 0.7 + 0.3));
        gen();
        const id = setInterval(gen, 80);
        return () => clearInterval(id);
    }, []);

    const textStyle: React.CSSProperties = {
        flexShrink: 0,
        padding: '0 60px',
        fontSize: '1.4rem',
        fontWeight: 500,
        whiteSpace: 'nowrap',
    };

    const fade = `linear-gradient(to right, ${backgroundColor} 0%, transparent 8%, transparent 88%, ${backgroundColor} 100%)`;

    return (
        <div style={{ width: '100%', height: 120, position: 'relative', overflow: 'hidden', backgroundColor, display: 'flex', alignItems: 'center' }}>
            {/* LEFT — Sentence scrolling right into center */}
            <div style={{ position: 'absolute', left: 0, top: 0, width: '50%', height: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
                <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', background: fade }} />
                <div style={{ display: 'flex', animation: 'marquee-right 25s linear infinite' }}>
                    {[0, 1].map(i => (
                        <span key={i} style={{ ...textStyle, color: '#2a2a2a' }}>{sentence}</span>
                    ))}
                </div>
            </div>

            {/* RIGHT — Code line emerging from center, same style */}
            <div style={{ position: 'absolute', left: '50%', top: 0, width: '50%', height: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
                <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', background: fade }} />
                <div style={{ display: 'flex', animation: 'marquee-right 30s linear infinite' }}>
                    {[0, 1].map(i => (
                        <span key={i} style={{ ...textStyle, color: '#569CD6', fontFamily: 'Monaco, Menlo, Consolas, monospace' }}>{codeLine}</span>
                    ))}
                </div>
            </div>

            {/* CENTER — Waveform Speech Block */}
            <div style={{
                position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 30,
                background: 'white', borderRadius: 50, padding: '12px 20px',
                boxShadow: '0 4px 24px rgba(0,0,0,0.12)', border: '1px solid #e8e8e8',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 28 }}>
                    {waveformBars.map((h, i) => (
                        <div key={i} style={{ width: 3, height: `${h * 28}px`, background: '#1a1a1a', borderRadius: 2, transition: 'height 0.08s ease' }} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TextToCodeMarquee;
