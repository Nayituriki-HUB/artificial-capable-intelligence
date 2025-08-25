
import React from 'react';
import type { Message } from '../types';
import { Sender } from '../types';
import { BrainCircuitIcon, UserIcon } from './Icons';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  const wrapperClasses = isUser ? 'flex justify-end' : 'flex justify-start';
  const bubbleClasses = isUser
    ? 'bg-indigo-600 text-white rounded-l-2xl rounded-tr-2xl'
    : 'bg-slate-700 text-slate-200 rounded-r-2xl rounded-tl-2xl';
  
  const formattedText = message.text.split('\n').map((line, index) => (
    <React.Fragment key={index}>
      {line}
      <br />
    </React.Fragment>
  ));

  return (
    <div className={`${wrapperClasses} group`}>
      <div className="flex items-start space-x-3 max-w-xl">
        {!isUser && (
          <div className="w-8 h-8 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center ring-1 ring-slate-600">
            <BrainCircuitIcon className="w-5 h-5 text-indigo-400" />
          </div>
        )}
        <div
          className={`px-5 py-3 shadow-md ${bubbleClasses}`}
        >
          <p className="text-sm leading-relaxed">{formattedText}</p>
        </div>
        {isUser && (
          <div className="w-8 h-8 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center ring-1 ring-slate-600">
            <UserIcon className="w-5 h-5 text-slate-400" />
          </div>
        )}
      </div>
    </div>
  );
};
