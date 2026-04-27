import * as yup from "yup";

export const stepOneSchema = yup.object({
  fullname: yup.string().required("Ad soyad zorunlu"),
  email: yup
    .string()
    .required("Email zorunlu")
    .matches(/^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/, "Geçerli email giriniz"),
  telephone: yup
    .string()
    .required("Telefon zorunlu")
    .matches(/^05\d{9}$/, "Geçerli telefon giriniz (05XXXXXXXXX)"),
});

export const stepTwoSchema = yup.object({
  address: yup
    .string()
    .required("Adres zorunlu")
    .min(5, "Geçerli bir adres giriniz")
    .max(200, "Adres çok uzun"),
  city: yup.string().required("Şehir zorunlu"),
  postcode: yup
    .string()
    .matches(/^\d{5}$/, "Geçerli posta kodu giriniz")
    .required("Posta kodu zorunlu"),
});
