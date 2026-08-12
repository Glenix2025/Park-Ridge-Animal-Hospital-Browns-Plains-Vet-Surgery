import React from 'react';

interface MascotAvatarProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const MascotAvatar: React.FC<MascotAvatarProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  return (
    <div className={`relative inline-flex items-center justify-center rounded-full bg-[#FAF9F0] overflow-hidden select-none shrink-0 ${sizeClasses[size]} ${className}`}>
      {/* Cute Cat & Dog Vector Illustration matching uploaded image */}
      <svg
        viewBox="0 0 200 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full transform hover:scale-105 transition-transform duration-300"
      >
        {/* Soft Off-White Cream Background Circle */}
        <circle cx="100" cy="90" r="88" fill="#F4F3EA" />

        {/* Top-Left Butterfly */}
        <g id="butterfly">
          {/* Left Wing */}
          <path d="M 36 26 C 28 20 25 32 32 38 C 26 38 28 48 35 44 C 36 40 36 32 36 26 Z" fill="#3D312A" />
          {/* Right Wing */}
          <path d="M 38 26 C 46 20 49 32 42 38 C 48 38 46 48 39 44 C 38 40 38 32 38 26 Z" fill="#3D312A" />
          {/* Body */}
          <ellipse cx="37" cy="35" rx="1.5" ry="7" fill="#3D312A" />
          {/* Antennae */}
          <path d="M 36 28 Q 33 22 30 23" stroke="#3D312A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M 38 28 Q 41 22 44 23" stroke="#3D312A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </g>

        {/* Top Paw Print */}
        <g id="pawprint">
          {/* Main Pad */}
          <ellipse cx="80" cy="27" rx="5.5" ry="4.5" fill="#D97030" />
          {/* Toe Dots */}
          <circle cx="73" cy="20" r="2" fill="#D97030" />
          <circle cx="78" cy="18" r="2.2" fill="#D97030" />
          <circle cx="84" cy="18" r="2.2" fill="#D97030" />
          <circle cx="88" cy="21" r="2" fill="#D97030" />
        </g>

        {/* Floor Baseline */}
        <line x1="8" y1="168" x2="192" y2="168" stroke="#3D312A" strokeWidth="3.5" strokeLinecap="round" />

        {/* CAT (LEFT) */}
        <g id="cat">
          {/* Curled Orange Tail on Left */}
          <path
            d="M 28 132 C 10 125 8 152 24 162 C 34 166 40 152 36 142"
            fill="none"
            stroke="#E07A38"
            strokeWidth="11"
            strokeLinecap="round"
          />

          {/* Cat Body - Left Calico Orange */}
          <path d="M 38 138 C 35 110 50 95 60 95 L 60 168 L 32 168 Z" fill="#E07A38" />

          {/* Cat Body - Right Calico Dark Grey */}
          <path d="M 60 95 C 70 95 85 110 82 138 L 88 168 L 60 168 Z" fill="#4A4440" />

          {/* Cat White Chest & Belly */}
          <path d="M 46 102 C 43 122 44 158 52 168 L 68 168 C 76 158 77 122 74 102 Z" fill="#FFFFFF" />

          {/* Center Paw Divider Line */}
          <rect x="58" y="132" width="4" height="36" rx="2" fill="#3D312A" />

          {/* Cat Head Base */}
          <ellipse cx="60" cy="72" rx="26" ry="22" fill="#FFFFFF" />

          {/* Left Orange Face Patch */}
          <path d="M 34 70 C 34 52 56 50 60 72 C 55 82 36 80 34 70 Z" fill="#E07A38" />

          {/* Right Dark Grey Face Patch */}
          <path d="M 86 70 C 86 52 64 50 60 72 C 65 82 84 80 86 70 Z" fill="#4A4440" />

          {/* Left Ear */}
          <path d="M 36 58 L 38 30 L 53 48 Z" fill="#E07A38" stroke="#3D312A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M 40 55 L 41 37 L 50 48 Z" fill="#F49F8D" />

          {/* Right Ear */}
          <path d="M 84 58 L 82 30 L 67 48 Z" fill="#4A4440" stroke="#3D312A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M 80 55 L 79 37 L 70 48 Z" fill="#F49F8D" />

          {/* Cat Eyes */}
          <circle cx="49" cy="69" r="3.5" fill="#3D312A" />
          <circle cx="71" cy="69" r="3.5" fill="#3D312A" />

          {/* Cat Nose & Mouth */}
          <path d="M 57 74 C 57 73 63 73 63 74 L 60 77 Z" fill="#3D312A" />
          <path d="M 55 79 Q 57.5 82 60 79 Q 62.5 82 65 79" fill="none" stroke="#3D312A" strokeWidth="2" strokeLinecap="round" />

          {/* Cat Whiskers - Left */}
          <line x1="36" y1="67" x2="21" y2="64" stroke="#3D312A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="35" y1="72" x2="19" y2="72" stroke="#3D312A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="36" y1="77" x2="21" y2="80" stroke="#3D312A" strokeWidth="2.5" strokeLinecap="round" />

          {/* Cat Whiskers - Right */}
          <line x1="84" y1="67" x2="99" y2="64" stroke="#3D312A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="85" y1="72" x2="101" y2="72" stroke="#3D312A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="84" y1="77" x2="99" y2="80" stroke="#3D312A" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* DOG (RIGHT) */}
        <g id="dog">
          {/* Sitting Back Hips */}
          <path d="M 100 138 C 96 118 108 100 138 100 C 168 100 180 118 176 138 C 182 148 178 168 170 168 L 106 168 C 98 168 94 148 100 138 Z" fill="#E07A38" />

          {/* Torso Body */}
          <path d="M 116 92 L 160 92 L 162 168 L 114 168 Z" fill="#E07A38" />

          {/* Cream Chest Patch */}
          <path d="M 128 92 C 128 112 120 118 128 132 C 138 144 148 132 148 118 C 148 112 148 92 128 92 Z" fill="#FCE8D0" />

          {/* Left Front Leg Dark Paw */}
          <path d="M 116 132 L 128 132 L 128 168 L 116 168 Z" fill="#3D2B1F" />

          {/* Right Front Leg Dark Paw */}
          <path d="M 148 132 L 160 132 L 160 168 L 148 168 Z" fill="#3D2B1F" />

          {/* Center Legs Gap */}
          <path d="M 132 134 L 144 134 L 144 168 L 132 168 Z" fill="#3D312A" />

          {/* Dog Collar */}
          <rect x="120" y="86" width="36" height="8" rx="4" fill="#3D2B1F" />

          {/* Dog Head Main Base */}
          <ellipse cx="138" cy="54" rx="31" ry="26" fill="#E07A38" />

          {/* Dog Left Ear */}
          <path
            d="M 112 40 C 98 38 90 52 96 72 C 100 82 112 76 116 58 Z"
            fill="#D97030"
            stroke="#3D312A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Dog Right Ear */}
          <path
            d="M 164 40 C 178 38 186 52 180 72 C 176 82 164 76 160 58 Z"
            fill="#D97030"
            stroke="#3D312A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Dog Cream Snout */}
          <ellipse cx="138" cy="62" rx="14" ry="11" fill="#FCE8D0" />

          {/* Dog Nose */}
          <path d="M 131 56 C 131 51 145 51 145 56 C 145 63 131 63 131 56 Z" fill="#3D312A" />

          {/* Dog Mouth Line */}
          <line x1="138" y1="62" x2="138" y2="68" stroke="#3D312A" strokeWidth="2.5" strokeLinecap="round" />

          {/* Dog Eyes */}
          <circle cx="125" cy="49" r="3.5" fill="#3D312A" />
          <circle cx="151" cy="49" r="3.5" fill="#3D312A" />
        </g>
      </svg>

      {/* Pulse Status Badge */}
      <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full shadow-xs"></span>
    </div>
  );
};
