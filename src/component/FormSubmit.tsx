import { useState } from "react";

type FormSubmitProps = {
  onSubmit: (data: { score: number; time: number }) => void;
};

function FormSubmit({ onSubmit }: FormSubmitProps) {
  const [formData, setFormData] = useState<ScoreFormData>({
    score: "",
    time: "",
  });
  const [errors, setErrors] = useState<{ score?: string; time?: string }>({});

  const validate = (): boolean => {
    const newErrors: { score?: string; time?: string } = {};

    if (formData.score === "" || formData.score < 0 || formData.score > 100) {
      newErrors.score = "Điểm phải nằm trong khoảng 0 - 100";
    }

    if (formData.time === "" || formData.time <= 0) {
      newErrors.time = "Thời gian phải > 0";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value === "" ? "" : Number(value),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      score: formData.score as number,
      time: formData.time as number,
    });

    setFormData({ score: "", time: "" });
    setErrors({});
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto p-6 bg-white shadow-lg rounded-2xl space-y-4"
    >
      <h2 className="text-xl font-bold text-center">Nhập Kết Quả</h2>

      <div>
        <label
          htmlFor="score"
          className="block text-sm font-medium text-gray-700"
        >
          Điểm (0 - 100)
        </label>
        <input
          type="number"
          id="score"
          name="score"
          value={formData.score}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 ${
            errors.score ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.score && (
          <p className="text-red-500 text-sm mt-1">{errors.score}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="time"
          className="block text-sm font-medium text-gray-700"
        >
          Thời gian (giây)
        </label>
        <input
          type="number"
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 ${
            errors.time ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.time && (
          <p className="text-red-500 text-sm mt-1">{errors.time}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Lưu kết quả
      </button>
    </form>
  );
}

export default FormSubmit;
