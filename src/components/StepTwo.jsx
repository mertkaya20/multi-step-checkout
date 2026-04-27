import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { stepTwoSchema } from "../schemas/schema";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

const StepTwo = ({ isCompleted, setIsCompleted }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onTouched",
    resolver: yupResolver(stepTwoSchema),
  });

  const navigate = useNavigate();

  function onSubmit() {
    navigate("/success");
    setIsCompleted({ ...isCompleted, steptwo: true });
  }
  return (
    <div className="min-h-screen flex justify-center py-16">
      <div className="w-full max-w-xl px-4 sm:px-0">
        <Header isCompleted={isCompleted} />
        <div className="flex flex-col gap-6">
          <h2 className="text-gray-500 text-sm tracking-wider">
            TESLİMAT BİLGİLERİ
          </h2>
          <form
            className="flex flex-col gap-8"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="flex flex-col gap-8 pb-6">
              <div className="flex flex-col gap-0.5">
                <label htmlFor="address" className="text-gray-500 text-xs">
                  ADRES
                </label>
                <input
                  type="text"
                  id="address"
                  placeholder="Atatürk Cad. No:1"
                  className="py-2 border-b border-gray-300 placeholder:text-gray-400 focus:outline-none focus:border-black text-sm"
                  {...register("address")}
                />
                {errors.address && (
                  <p className="text-red-500">{errors.address.message}</p>
                )}
              </div>
              <div className="flex gap-4">
                <div className="flex flex-1 flex-col gap-0.5">
                  <label htmlFor="city" className="text-gray-500 text-xs">
                    ŞEHİR
                  </label>
                  <input
                    type="text"
                    id="city"
                    placeholder="İstanbul"
                    className="py-2 border-b border-gray-300 placeholder:text-gray-400 focus:outline-none focus:border-black text-sm"
                    {...register("city")}
                  />
                  {errors.city && (
                    <p className="text-red-500">{errors.city.message}</p>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-0.5">
                  <label htmlFor="postcode" className="text-gray-500 text-xs">
                    POSTA KODU
                  </label>
                  <input
                    type="text"
                    id="postcode"
                    placeholder="34000"
                    className="py-2 border-b border-gray-300 placeholder:text-gray-400 focus:outline-none focus:border-black text-sm"
                    {...register("postcode")}
                  />
                  {errors.postcode && (
                    <p className="text-red-500">{errors.postcode.message}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="bg-gray-300 w-full h-px "></div>

            {/*Sipariş Özeti*/}
            <div className="bg-gray-100">
              <div className="flex flex-col gap-4 py-4 px-6 ">
                <h2 className="text-gray-400 text-sm tracking-wider">
                  SİPARİŞ ÖZETİ
                </h2>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between">
                      <h3 className="text-gray-600 text-sm">Laptop</h3>
                      <p className="text-sm font-medium">₺25.000</p>
                    </div>
                    <div className="flex justify-between">
                      <h3 className="text-gray-600 text-sm">Mouse</h3>
                      <p className="text-sm font-medium">₺450</p>
                    </div>
                    <div className="flex justify-between">
                      <h3 className="text-gray-600 text-sm">Kargo</h3>
                      <p className="text-sm font-medium">Ücretsiz</p>
                    </div>
                  </div>
                  <div className="bg-gray-300 w-full h-px "></div>
                  <div className="flex justify-between">
                    <h3 className="font-medium">Toplam</h3>
                    <p className="font-semibold">₺25.450</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => {
                  setIsCompleted({ ...isCompleted, stepone: false });
                  navigate("/");
                }}
                className="text-gray-500 border-gray-300 border-2 px-6 py-4 cursor-pointer"
              >
                ← Geri
              </button>
              <button
                type="submit"
                className="flex-1 text-white bg-black px-6 py-4 cursor-pointer disabled:cursor-not-allowed disabled:bg-gray-300 "
                disabled={!isValid}
              >
                SİPARİŞİ TAMAMLA
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StepTwo;
