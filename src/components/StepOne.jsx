import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { stepOneSchema } from "../schemas/schema";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
const StepOne = ({
  isCompleted,
  setIsCompleted,
  stepOneData,
  setStepOneData,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onTouched",
    resolver: yupResolver(stepOneSchema),
    defaultValues: stepOneData || {},
  });

  const navigate = useNavigate();

  function onSubmit(data) {
    setStepOneData(data);
    setIsCompleted({ ...isCompleted, stepone: true });
    navigate("/steptwo");
  }
  return (
    <div className="min-h-screen flex justify-center py-16">
      <div className="w-full max-w-xl px-4 sm:px-0">
        <Header isCompleted={isCompleted} />
        <div className="flex flex-col gap-6">
          <h2 className="text-gray-500 text-sm tracking-wider">
            KİŞİSEL BİLGİLER
          </h2>
          <form
            className="flex flex-col gap-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="flex flex-col gap-0.5">
              <label htmlFor="fullname" className="text-gray-500 text-xs">
                AD SOYAD
              </label>
              <input
                type="text"
                id="fullname"
                placeholder="Ali Veli"
                className="py-2 border-b border-gray-300 placeholder:text-gray-400 focus:outline-none focus:border-black text-sm"
                {...register("fullname")}
              />
              {errors.fullname && (
                <p className="text-red-500">{errors.fullname.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-0.5">
              <label htmlFor="email" className="text-gray-500 text-xs">
                E-POSTA
              </label>
              <input
                type="email"
                id="email"
                placeholder="ali@ornek.com"
                className="py-2 border-b border-gray-300 placeholder:text-gray-400 focus:outline-none focus:border-black text-sm"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500">{errors.email.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-0.5">
              <label htmlFor="telephone" className="text-gray-500 text-xs">
                TELEFON
              </label>
              <input
                type="text"
                id="telephone"
                placeholder="0500 000 00 00"
                className="py-2 border-b border-gray-300 placeholder:text-gray-400 focus:outline-none focus:border-black text-sm"
                {...register("telephone")}
              />
              {errors.telephone && (
                <p className="text-red-500">{errors.telephone.message}</p>
              )}
            </div>
            <button
              disabled={!isValid}
              className="text-white bg-black p-2.5 hover:bg-gray-700 hover:cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              İleri →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StepOne;
