import React from "react";

const Header = ({ isCompleted }) => {
  const currentPage = isCompleted.stepone ? 2 : 1;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-gray-300"></div>
        <span className="flex-11/12 text-gray-500 tracking-widest text-sm">
          SİPARİŞ
        </span>
      </div>
      <h1 className="flex flex-col font-bold text-3xl">
        Siparişini <span>Tamamla</span>
      </h1>
      <div className="flex items-center gap-3 py-12">
        {/* 1 - Bilgiler */}
        <div className="flex items-center gap-2">
          {/* 1 - Bilgiler */}
          <div
            className={`rounded-full w-8 h-8 flex items-center justify-center text-sm text-white
            ${isCompleted.stepone ? "bg-gray-400" : "bg-black"}`}
          >
            {isCompleted.stepone ? "✓" : "1"}
          </div>
          <p className={isCompleted.stepone ? "text-gray-400" : "text-black"}>
            Bilgiler
          </p>
        </div>

        {/* Çizgi */}
        <div className="flex-1 h-px bg-gray-300"></div>

        {/* 2 - Teslimat */}
        <div className="flex items-center gap-2">
          <div
            className={`rounded-full w-8 h-8 flex items-center justify-center text-sm
            ${isCompleted.steptwo ? "bg-gray-400 text-white" : currentPage === 2 ? "bg-black text-white" : "border border-gray-300 text-gray-400"}`}
          >
            {isCompleted.steptwo ? "✓" : "2"}
          </div>
          <p
            className={
              isCompleted.steptwo
                ? "text-gray-400"
                : currentPage === 2
                  ? "text-black"
                  : "text-gray-400"
            }
          >
            Teslimat
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;
