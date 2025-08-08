import React from 'react'

type ButtonProps = {
  text: string;
  width: string;
  height?: string;
}

const Button: React.FC<ButtonProps> = ({ text, width, height }) => {
  return (
    <button 
      className={`bg-[#CA0100] uppercase rounded-[6px] font-bold text-[12px] md:text-[14px] lg:text-[16px] flex justify-center items-center text-white`} 
      style={{ width, height: height || '40px' }}
    >
      {text}
    </button>
  )
}

export default Button
