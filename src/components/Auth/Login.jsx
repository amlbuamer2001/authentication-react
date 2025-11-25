import { Link } from "react-router-dom";
import useSendCode from "../../hooks/auth/useSendCode";

export default function Login() {
  const { register, handleSubmit, errors, isLoading } = useSendCode();

  return (
    <section className="login_page">
      <div className="login_box">
        <h3 className="title">مرحباً بعودتك 👋</h3>
        <p className="subtitle">أدخل رقم هاتفك لإرسال كود التأكيد</p>

        <form onSubmit={handleSubmit}>
          <div className="form_group">
            <label>رقم الهاتف</label>
            <div className="phone_input">
              <input
                type="text"
                {...register("countryCode")}
                className="country_code_input"
                placeholder="+20"
              />
              <input
                type="tel"
                {...register("phone")}
                placeholder=" رقم هاتف"
              />
            </div>
            {errors.countryCode && <p className="error">{errors.countryCode.message}</p>}
            {errors.phone && <p className="error">{errors.phone.message}</p>}
          </div>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "جارٍ الإرسال..." : "إرسال كود التأكيد"}
          </button>

          <p className="note">
            ليس لديك حساب؟ <Link to="/signup">إنشاء حساب جديد</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
