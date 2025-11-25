import { useLocation } from "react-router-dom";
import useConfirmCode from "../../hooks/auth/useConfirmCode";

export default function ConfirmCode() {
  const location = useLocation();
  const phone = location.state?.phone;
  const { register, handleSubmit, errors, isLoading } = useConfirmCode(phone);

  return (
    <section className="login_page" dir="rtl">
      <div className="login_box">
        <h3 className="title">تأكيد الكود </h3>
        <p className="subtitle">أدخل الكود المرسل إلى رقمك</p>

        <form onSubmit={handleSubmit}>
          <div className="form_group">
            <label>كود التأكيد</label>
            <input type="text" {...register("code")} placeholder="أدخل الكود" />
            {errors.code && <p className="error">{errors.code.message}</p>}
          </div>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "جارٍ التحقق..." : "تأكيد الكود"}
          </button>
        </form>
      </div>
    </section>
  );
}
