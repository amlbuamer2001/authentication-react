import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useMutation } from "@tanstack/react-query";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function useSendCode() {
  const navigate = useNavigate();

  const schema = yup.object().shape({
    countryCode: yup.string().required("كود الدولة مطلوب"),
    phone: yup.string().required("رقم الهاتف مطلوب"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { countryCode: "+20" },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.post("/auth/send-code", {
        phone_code: data.countryCode,
        phone: data.phone,
        type: "player",
      });
      return response.data;
    },

    onSuccess: (data, variables) => {
      if (data?.code === 200) {
        toast.success("تم إرسال الكود إلى رقم الهاتف ");
        navigate("/confirm-code", {
          state: {
            phone_code: variables.countryCode,
            phone: variables.phone,
            type: "player",
            from: "login", 
          },
        });
      } else {
        toast.error(data?.message || "فشل إرسال الكود ");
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
  };
}
