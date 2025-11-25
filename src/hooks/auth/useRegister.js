import { useMutation } from "@tanstack/react-query";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function useRegister() {
  const navigate = useNavigate();

  const schema = yup.object().shape({
    first_name: yup.string().required("الاسم الأول مطلوب"),
    last_name: yup.string().required("الاسم الأخير مطلوب"),
    phone_code: yup.string().required("كود الدولة مطلوب"),
    phone: yup.string().required("رقم الهاتف مطلوب"),
    birth_date: yup
      .string()
      .required("تاريخ الميلاد مطلوب")
      .matches(/^\d{4}$/, "يجب أن يتكون تاريخ الميلاد من 4 أرقام"),
    gender: yup.string().required("النوع مطلوب"),
    type: yup
      .string()
      .required("نوع الحساب مطلوب")
      .oneOf(["player", "playground_owner"], "نوع الحساب غير صالح"),
    governorate_id: yup.string().when("type", {
      is: "player",
      then: (schema) => schema.required("المحافظة مطلوبة"),
    }),
    area_id: yup.string().when("type", {
      is: "player",
      then: (schema) => schema.required("المنطقة مطلوبة"),
    }),
    image: yup
      .mixed()
      .required("الصورة مطلوبة")
      .test(
        "fileType",
        "يجب أن يكون ملفًا من نوع صورة صالحة.",
        (value) => {
          if (!value?.[0]) return false;
          const allowedTypes = [
            "image/jpeg",
            "image/jpg",
            "image/png",
            "image/bmp",
            "image/gif",
            "image/webp",
            "image/svg+xml",
            "image/tiff",
            "image/x-icon",
          ];
          return allowedTypes.includes(value[0].type);
        }
      ),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      phone_code: "+20",
      gender: "",
      type: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (formData) => {
      const response = await axiosInstance.post("/auth/send-code", {
        phone_code: formData.phone_code,
        phone: formData.phone,
        type: formData.type,
      });
      return { response: response.data, formData };
    },

    onSuccess: (data) => {
      if (data.response?.code === 200) {
        toast.success("تم إرسال كود التأكيد إلى رقمك ");
        navigate("/confirm-code", {
          state: {
            ...data.formData, 
            from: "register", 
          },
        });
      } else {
        toast.error(data.response?.message || "فشل إرسال الكود ");
      }
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "حدث خطأ أثناء إرسال الكود ");
    },
  });

  return {
    register,
    handleSubmit: handleSubmit((data) => mutate(data)),
    errors,
    isLoading: isPending,
    watch,
  };
}
