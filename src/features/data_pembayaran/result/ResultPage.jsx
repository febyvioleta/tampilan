import { useState, useEffect } from "react";
import { useUploadStore } from "../../../shared/store/uploadStore";
import { useNavigate } from "react-router-dom";
import { useNotifyStore } from "../../../shared/store/notifyStore";

import "./result.css";

/* ================= PAGINATION ================= */

function Pagination({ total, page, setPage, limit = 10 }) {
  const totalPage = Math.ceil(total / limit);

  if (totalPage <= 1) return null;

  const pages = [];

  let start = Math.max(1, page - 2);
  let end = Math.min(totalPage, page + 2);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(1)}>
        « First
      </button>

      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        ‹ Prev
      </button>

      {start > 1 && <span>...</span>}

      {pages.map((p) => (
        <button
          key={p}
          className={p === page ? "active" : ""}
          onClick={() => setPage(p)}
        >
          {p}
        </button>
      ))}

      {end < totalPage && <span>...</span>}

      <button disabled={page === totalPage} onClick={() => setPage(page + 1)}>
        Next ›
      </button>

      <button disabled={page === totalPage} onClick={() => setPage(totalPage)}>
        Last »
      </button>
    </div>
  );
}

/* ================= MAIN ================= */

export default function ResultPage() {
  const result = useUploadStore((s) => s.result);

  const { message, type, clear } = useNotifyStore();

  const navigate = useNavigate();

  const [pageDuplicate, setPageDuplicate] = useState(1);
  const [pageSuccess, setPageSuccess] = useState(1);
  const [pageFail, setPageFail] = useState(1);

  const limit = 10;

  /* RESET PAGE SAAT DATA BERUBAH */
  useEffect(() => {
    setPageDuplicate(1);
    setPageSuccess(1);
    setPageFail(1);
  }, [result]);

  if (!result) {
    return (
      <div className="page">
        <div className="card">
          <p>Belum ada data upload</p>
        </div>
      </div>
    );
  }

  /* ================= DATA ================= */

  const duplicate = result["Detail Sudah Ada"] || [];
  const success = result["Detail Berhasil"] || [];
  const failed = result["Detail Gagal"] || [];

  const slice = (data, page) => {
    const start = (page - 1) * limit;

    return data.slice(start, start + limit);
  };

  return (
    <div className="page">
      <div className="card">
        {/* ================= NOTIFICATION ================= */}

        {message && (
          <div className={`notify ${type}`}>
            {message}
            <button onClick={clear}>✖</button>
          </div>
        )}

        <h1 className="title">Hasil Upload</h1>

        {/* ================= SUMMARY ================= */}

        <div className="result-summary">
          <div className="result-box success">
            <h3>Berhasil</h3>
            <p>{result.Berhasil || 0}</p>
          </div>

          <div className="result-box warning">
            <h3>Sudah Ada</h3>
            <p>{result["Sudah ada"] || 0}</p>
          </div>

          <div className="result-box error">
            <h3>Gagal</h3>
            <p>{result.Gagal || 0}</p>
          </div>

          <div className="result-box info">
            <h3>Diterima</h3>
            <p>{result["Di terima"] || 0}</p>
          </div>
        </div>

        {/* ================= DUPLICATE ================= */}

        {duplicate.length > 0 && (
          <div className="detail-section">
            <h2>📌 Data Sudah Ada</h2>

            <div className="table-wrap">
              <table className="detail-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>No Transaksi</th>
                    <th>Nama</th>
                    <th>Nominal</th>
                    <th>Keterangan</th>
                  </tr>
                </thead>

                <tbody>
                  {slice(duplicate, pageDuplicate).map((item, i) => (
                    <tr key={i}>
                      <td>{(pageDuplicate - 1) * limit + i + 1}</td>

                      <td>{item.no_transaksi}</td>

                      <td>{item.data?.["Nama Pelanggan"]}</td>

                      <td>{item.data?.["Nominal Pembayaran"]}</td>

                      <td>{item.keterangan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              total={duplicate.length}
              page={pageDuplicate}
              setPage={setPageDuplicate}
            />
          </div>
        )}

        {/* ================= SUCCESS ================= */}

        {success.length > 0 && (
          <div className="detail-section">
            <h2>📌 Data Berhasil</h2>

            <div className="table-wrap">
              <table className="detail-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>No Transaksi</th>
                    <th>Nama</th>
                    <th>Nominal</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {slice(success, pageSuccess).map((item, i) => (
                    <tr key={i}>
                      <td>{(pageSuccess - 1) * limit + i + 1}</td>

                      <td>{item.data?.["No Transaksi"]}</td>

                      <td>{item.data?.["Nama Pelanggan"]}</td>

                      <td>{item.data?.["Nominal Pembayaran"]}</td>

                      <td>Berhasil</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              total={success.length}
              page={pageSuccess}
              setPage={setPageSuccess}
            />
          </div>
        )}

        {/* ================= FAILED ================= */}

        {failed.length > 0 && (
          <div className="detail-section">
            <h2>📌 Data Gagal</h2>

            <div className="table-wrap">
              <table className="detail-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>No Transaksi</th>
                    <th>Nama</th>
                    <th>Error</th>
                    <th>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {slice(failed, pageFail).map((item, i) => (
                    <tr key={i}>
                      <td>{(pageFail - 1) * limit + i + 1}</td>

                      <td>{item.data?.["No Transaksi"]}</td>

                      <td>{item.data?.["Nama Pelanggan"]}</td>

                      <td className="error-text">{item.error}</td>

                      <td>
                        <button
                          className="edit-btn"
                          onClick={() =>
                            navigate("/edit-failed", {
                              state: item.data,
                            })
                          }
                        >
                          ✏️ Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              total={failed.length}
              page={pageFail}
              setPage={setPageFail}
            />
          </div>
        )}
      </div>
    </div>
  );
}
