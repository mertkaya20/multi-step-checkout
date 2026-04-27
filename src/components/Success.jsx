import React from "react";
import Header from "./Header";
const orderNumber = Math.floor(Math.random() * 900000) + 100000;

const Success = ({ isCompleted }) => {
  return (
    <div className="min-h-screen flex justify-center py-16">
      <div className="w-full max-w-xl px-4 sm:px-0">
        <Header isCompleted={isCompleted} />
        <div className="flex flex-col items-center text-center gap-6 py-16">
          <div className="w-16 h-16 rounded-full border border-black flex items-center justify-center text-xl">
            ✓
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-bold">Sipariş alındı!</h2>
            <p className="text-gray-500 text-sm">
              Siparişin başarıyla oluşturuldu.
            </p>
            <p className="text-gray-500 text-sm">
              Onay e-postası gönderilecek.
            </p>
          </div>
          <div className="border border-gray-300 px-6 py-2 text-sm text-gray-500">
            ORD-{orderNumber}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
