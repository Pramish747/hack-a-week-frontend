import { useState } from "react";

const districts = ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara"];

const offices = {
  Kathmandu: ["Malpot Office", "Yatayat Office", "Passport Office"],
  Lalitpur: ["Malpot Office", "Yatayat Office"],
  Bhaktapur: ["Malpot Office","Passport Office","Yatayat Office"],
  Pokhara: ["Yatayat Office", "Passport Office"],
};

export default function SubmitReport() {
  const [district, setDistrict] = useState("");
  const [office, setOffice] = useState("");
  const [experience, setExperience] = useState("");
  const [description, setDescription] = useState("");

  const charCount = description.length;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-6 space-y-5">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          Submit Anonymous Report
        </h1>

        {/* District */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Select District
          </label>
          <select
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              setOffice("");
            }}
          >
            <option value="">Choose a district...</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Office */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Select Government Office
          </label>
          <select
            className="w-full border rounded-md px-3 py-2 disabled:bg-gray-100"
            value={office}
            onChange={(e) => setOffice(e.target.value)}
            disabled={!district}
          >
            <option value="">
              {district ? "Select an office..." : "Select a district first"}
            </option>
            {district &&
              offices[district]?.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
          </select>
        </div>

        {/* Experience */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            What did you experience?
          </label>
          <div className="flex gap-4">
            {["Bribe Request", "Work Delay"].map((type) => (
              <label
                key={type}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <input
                  type="radio"
                  name="experience"
                  value={type}
                  checked={experience === type}
                  onChange={(e) => setExperience(e.target.value)}
                  className="accent-blue-600"
                />
                {type}
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Describe What Happened
          </label>
          <textarea
            className="w-full border rounded-md px-3 py-2 h-28 resize-none focus:ring-2 focus:ring-blue-500"
            placeholder="Describe what happened. Avoid personal names."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <small className="text-xs text-gray-500">
            {charCount} / 500 characters (minimum 20)
          </small>
        </div>

        {/* File */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Evidence Upload (Optional)
          </label>
          <input
            type="file"
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>

        {/* Limit */}
        <div className="text-sm text-gray-600">
          <p className="font-medium">Daily Report Limit</p>
          <strong>0 / 2 used</strong>
        </div>

        {/* Submit */}
        <button
          disabled={
            !district || !office || !experience || description.length < 20
          }
          className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold
                     hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Submit Anonymous Report
        </button>

        <p className="text-xs text-gray-500 text-center">
          Your identity is never collected. IP addresses are securely hashed for
          abuse prevention only.
        </p>
      </div>
    </div>
  );
}
