import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import api from "../../../shared/api/client";

import { useUploadStore } from "../../../shared/store/uploadStore";
import { useNotifyStore } from "../../../shared/store/notifyStore";

import "./editFailed.css";


export default function EditFailedPage() {

  const { state } = useLocation();

  const navigate = useNavigate();


  const setResult = useUploadStore((s) => s.setResult);

  const notify = useNotifyStore();


  const [form, setForm] = useState({});

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");


  /* ================= INIT DATA ================= */

  useEffect(() => {

    // Kalau dibuka langsung tanpa data
    if (!state) {

      notify.showError("Data tidak ditemukan");

      navigate("/result");

      return;
    }

    setForm(state);

  }, [state, navigate, notify]);


  /* ================= CHANGE ================= */

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };


  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    setError("");


    try {

      // kirim ulang ke backend
      await api.post("/retry-transaksi", form);


      /* ================= UPDATE STORE ================= */

      setResult((prev) => {

        if (!prev) return prev;


        const failed = prev["Detail Gagal"] || [];

        const success = prev["Detail Berhasil"] || [];


        const newFailed = failed.filter(
          (item) =>
            item.data?.["No Transaksi"] !==
            form["No Transaksi"]
        );


        const newSuccess = [
          ...success,
          { data: form }
        ];


        return {
          ...prev,

          "Detail Gagal": newFailed,

          "Detail Berhasil": newSuccess,

          Gagal: newFailed.length,

          Berhasil: prev.Berhasil + 1
        };
      });


      notify.showSuccess("✅ Data berhasil disimpan");

      navigate("/result");


    } catch (err) {

      const msg =
        err.response?.data?.message ||
        "❌ Gagal menyimpan data";

      setError(msg);

      notify.showError(msg);

    } finally {

      setLoading(false);
    }
  };


  /* ================= UI ================= */

  return (
    <div className="edit-page">

      <div className="edit-card">

        <h2 className="edit-title">
          Edit Data Gagal
        </h2>


        <form
          className="edit-form"
          onSubmit={handleSubmit}
        >

          {Object.keys(form).map((key) => (

            <div
              key={key}
              className="form-group"
            >

              <label>{key}</label>

              <input
                name={key}
                value={form[key] || ""}
                onChange={handleChange}
              />

            </div>
          ))}


          {error && (
            <div className="form-error">
              {error}
            </div>
          )}


          <button
            type="submit"
            disabled={loading}
            className="save-btn"
          >
            {loading ? "Menyimpan..." : "Simpan"}
          </button>

        </form>

      </div>
    </div>
  );
}
