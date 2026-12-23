import React from 'react';

export const LilacFlower: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-[38px] h-[38px]',
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden shrink-0 ${className}`}
      aria-hidden="true"
    >
      <img
        src="./assets/aistudio/Gemini_Generated_Image_f2ca50c3b8a71ef9_361806c2.jpeg"
        alt=""
        className="w-full h-full object-contain scale-[2.3] mix-blend-multiply pointer-events-none select-none"
      />
    </span>
  );
};

export const LilacBrandMark: React.FC<{
  className?: string;
  flowerClass?: string;
  isFooter?: boolean;
}> = ({
  className = '',
  flowerClass = 'w-[36px] h-[36px] sm:w-[40px] sm:h-[40px]',
  isFooter = false,
}) => {
  return (
    <span
      className={`brand inline-flex items-center gap-[9px] font-sans font-bold text-[#1d1d1f] tracking-[-0.05em] select-none whitespace-nowrap ${
        isFooter ? 'text-[17px]' : 'text-[25px] sm:text-[26px]'
      } ${className}`}
    >
      <LilacFlower className={isFooter ? 'w-[34px] h-[34px]' : flowerClass} />
      <span>
        <span>LILAC</span>
        {/* S도 검정색으로 */}
        <span className="text-[#1d1d1f]">S</span>
        <span
          className={`font-medium tracking-normal text-[#626269] ${
            isFooter ? 'text-[13px] sm:text-[14px]' : 'text-[16px]'
          }`}
        >
          {' '}
          LAB
        </span>
      </span>
    </span>
  );
};
