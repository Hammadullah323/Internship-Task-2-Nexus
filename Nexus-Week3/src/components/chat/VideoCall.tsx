import React, { useState } from 'react';
import { PhoneOff, Mic, MicOff, Video, VideoOff, MonitorUp, MoreVertical } from 'lucide-react';
import { Button } from '../ui/Button';

interface VideoCallProps {
  onEndCall: () => void;
  callerName: string;
}

export const VideoCall: React.FC<VideoCallProps> = ({ onEndCall, callerName }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col animate-fade-in">
      {/* Header */}
      <div className="p-4 flex justify-between items-center bg-gray-800/80 backdrop-blur-md absolute top-0 left-0 right-0 z-10 text-white">
        <div>
          <h2 className="text-lg font-semibold">{callerName}</h2>
          <p className="text-xs text-gray-300">00:15</p>
        </div>
        <Button variant="ghost" size="sm" className="text-white hover:bg-gray-700">
          <MoreVertical size={20} />
        </Button>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 relative bg-black flex items-center justify-center">
        {/* Remote Video Mock */}
        {isVideoOff ? (
          <div className="flex flex-col items-center">
             <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center text-3xl font-bold text-gray-400 mb-4">
              {callerName.charAt(0)}
             </div>
             <p className="text-white">{callerName} has video off</p>
          </div>
        ) : (
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            alt="Remote caller" 
            className="w-full h-full object-cover"
          />
        )}

        {/* Local Video Mock */}
        <div className="absolute bottom-24 right-6 w-48 h-32 bg-gray-800 rounded-xl overflow-hidden border-2 border-gray-700 shadow-2xl">
           <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" 
            alt="Local user" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Controls Footer */}
      <div className="p-6 flex justify-center gap-4 bg-gray-800/90 backdrop-blur-md absolute bottom-0 left-0 right-0 z-10">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`p-4 rounded-full flex items-center justify-center transition-colors ${isMuted ? 'bg-error-500 text-white hover:bg-error-600' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
        >
          {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
        </button>
        
        <button 
          onClick={() => setIsVideoOff(!isVideoOff)}
          className={`p-4 rounded-full flex items-center justify-center transition-colors ${isVideoOff ? 'bg-error-500 text-white hover:bg-error-600' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
        >
          {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
        </button>
        
        <button 
          onClick={() => setIsScreenSharing(!isScreenSharing)}
          className={`p-4 rounded-full flex items-center justify-center transition-colors ${isScreenSharing ? 'bg-primary-500 text-white hover:bg-primary-600' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
        >
          <MonitorUp size={24} />
        </button>
        
        <button 
          onClick={onEndCall}
          className="p-4 rounded-full flex items-center justify-center bg-error-600 text-white hover:bg-error-700 shadow-lg shadow-error-500/30 transition-all ml-4"
        >
          <PhoneOff size={24} />
        </button>
      </div>
    </div>
  );
};
