import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "sonner";
import { useNavigate, useLocation } from "react-router-dom";
import { useCookies } from "react-cookie";

export default function useConfirmCode() {
  const navigate = useNavigate();
  const location = useLocation();
  const [, setCookie] = useCookies(["token"]);

  const { phone_code, phone, type = "player", from, ...formData } = location.state || {};

  const schema = yup.object().shape({
    code: yup
      .string()
      .required("الكود مطلوب")
      .length(4, "الكود يجب أن يكون من 4 أرقام"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      const userType = type || "player";

      const confirmResponse = await axiosInstance.post("/auth/confirm-code", {
        phone_code,
        phone,
        code: data.code,
        type: userType,
      });

      if (confirmResponse.data?.code === 200 && from === "register") {
        const registerData = new FormData();

        const allData = {
          ...formData,
          phone,
          phone_code,
          type: userType,
          register_from: "android",
          register_type: "normal",
        };

        for (const key in allData) {
          if (key === "image" && allData.image?.[0]) {
            registerData.append("image", allData.image[0]);
          } else if (allData[key]) {
            registerData.append(key, allData[key]);
          }
        }

        const registerResponse = await axiosInstance.post("/auth/users", registerData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        return registerResponse.data;
      }

      return confirmResponse.data;
    },

    onSuccess: (data) => {
      if (data?.code === 200) {
        toast.success("تم تأكيد الكود بنجاح ");
        setCookie("token", data?.data?.token);
        navigate("/");
      } else {
        toast.error(data?.message || "حدث خطأ أثناء التأكيد");
      }
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "حدث خطأ أثناء التأكيد");
    },
  });

  return {
    register,
    handleSubmit: handleSubmit((data) => mutate(data)),
    errors,
    isLoading: isPending,
  };
}
