import { Link } from "react-router-dom";
import useRegister from "../../hooks/auth/useRegister";

export default function Register() {
  const { register, handleSubmit, errors, isLoading, watch } = useRegister();
  const userType = watch("type");

  return (
    <section className="register_section main_section mt-100" dir="rtl">
      <div className="container">
        <div className="form_wrapper">
          <h3 className="section_title">إنشاء حساب جديد</h3>
          <p className="section_description">املأ بياناتك لإنشاء الحساب</p>

          <form className="form_ui mt-3" onSubmit={handleSubmit}>
            <div className="form_group mb-3">
              <label>الاسم الأول</label>
              <input
                type="text"
                {...register("first_name")}
                className="form-control"
              />
              {errors.first_name && (
                <p className="text-danger">{errors.first_name.message}</p>
              )}
            </div>

            <div className="form_group mb-3">
              <label>الاسم الأخير</label>
              <input
                type="text"
                {...register("last_name")}
                className="form-control"
              />
              {errors.last_name && (
                <p className="text-danger">{errors.last_name.message}</p>
              )}
            </div>

            <div className="form_group mb-3">
              <label>كود الدولة</label>
              <input
                type="text"
                {...register("phone_code")}
                className="form-control"
                placeholder="+20"
              />
              {errors.phone_code && (
                <p className="text-danger">{errors.phone_code.message}</p>
              )}
            </div>

            <div className="form_group mb-3">
              <label>رقم الهاتف</label>
              <input type="tel" {...register("phone")} className="form-control" />
              {errors.phone && (
                <p className="text-danger">{errors.phone.message}</p>
              )}
            </div>

            <div className="form_group mb-3">
              <label>سنة الميلاد</label>
              <input
                type="number"
                {...register("birth_date")}
                className="form-control"
                placeholder="مثال: 2000"
              />
              {errors.birth_date && (
                <p className="text-danger">{errors.birth_date.message}</p>
              )}
            </div>
            <div className="form_group mb-3">
              <label>النوع</label>
              <select {...register("gender")} className="form-control">
                <option value="">اختر النوع</option>
                <option value="male">ذكر</option>
                <option value="female">أنثى</option>
              </select>
              {errors.gender && (
                <p className="text-danger">{errors.gender.message}</p>
              )}
            </div>

            <div className="form_group mb-3">
              <label>نوع الحساب</label>
              <select {...register("type")} className="form-control">
                <option value="">اختر النوع</option>
                <option value="player">لاعب</option>
                <option value="playground_owner">مالك ملعب</option>
              </select>
              {errors.type && (
                <p className="text-danger">{errors.type.message}</p>
              )}
            </div>

            {userType === "player" && (
              <>
                <div className="form_group mb-3">
                  <label>المحافظة</label>
                  <input
                    type="text"
                    {...register("governorate_id")}
                    className="form-control"
                  />
                  {errors.governorate_id && (
                    <p className="text-danger">
                      {errors.governorate_id.message}
                    </p>
                  )}
                </div>

                <div className="form_group mb-3">
                  <label>المنطقة</label>
                  <input
                    type="text"
                    {...register("area_id")}
                    className="form-control"
                  />
                  {errors.area_id && (
                    <p className="text-danger">{errors.area_id.message}</p>
                  )}
                </div>
              </>
            )}

            <div className="form_group mb-3">
              <label>الصورة الشخصية</label>
              <input
                type="file"
                {...register("image")}
                accept="image/*"
                className="form-control"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={isLoading}
            >
              {isLoading ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب"}
            </button>

            <p className="note mt-3 text-center">
              لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
