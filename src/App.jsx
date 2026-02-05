import { useState } from "react";
import * as XLSX from "xlsx";

export default function App() {
  const [data, setData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  const handleFile = (file) => {
    if (!file) return;
    setLoading(true);
    setProgress(0);
    setCurrentPage(1);

    let percent = 0;
    const interval = setInterval(() => {
      percent += 10;
      setProgress(percent);

      if (percent >= 100) {
        clearInterval(interval);
        const reader = new FileReader();
        reader.onload = (e) => {
          const wb = XLSX.read(e.target.result, { type: "binary" });
          const sheet = wb.Sheets[wb.SheetNames[0]];
          const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });
          setHeaders(json[0] || []);
          setData(json.slice(1));
          setLoading(false);
        };
        reader.readAsBinaryString(file);
      }
    }, 120);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentData = data.slice(startIndex, startIndex + rowsPerPage);

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Upload Files</h1>

        {/* UPLOAD */}
        <label
          className={`drop ${isDragOver ? "active" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept=".xlsx,.xls"
            hidden
            onChange={(e) => handleFile(e.target.files[0])}
          />
          <p className="drop-text">Drag file Excel ke sini</p>
          <span className="browse">Browse Files</span>
        </label>

        {/* PROGRESS */}
        {loading && (
          <div className="progress">
            <div style={{ width: `${progress}%` }} />
          </div>
        )}

        {/* TOMBOL KIRIM DI BAWAH UPLOAD */}
        {data.length > 0 && !loading && (
          <button className="submit-btn">Kirim Data</button>
        )}

        {/* TABLE */}
        {data.length > 0 && !loading && (
          <>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentData.map((row, i) => (
                    <tr key={i}>
                      {row.map((c, j) => (
                        <td key={j}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Prev
              </button>
              <span>{currentPage} / {totalPages}</span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>

      <style>{`
        body { margin: 0; font-family: system-ui; }
        .page {
          min-height: 100vh;
          background: #f1f5f9;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .card {
          width: 100%;
          max-width: 1000px;
          background: #fff;
          border-radius: 16px;
          padding: 28px;
        }
        .title {
          font-size: 28px;
          margin-bottom: 16px;
        }

        .drop {
          border: 2px dashed #cbd5e1;
          border-radius: 14px;
          height: 140px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 8px;
          background: #f8fafc;
          cursor: pointer;
        }
        .drop.active {
          border-color: #3b82f6;
          background: #eff6ff;
        }
        .drop-text {
          color: #475569;
        }
        .browse {
          background: #3b82f6;
          color: white;
          padding: 8px 18px;
          border-radius: 999px;
          font-size: 14px;
        }

        .submit-btn {
          margin-top: 16px;
          width: fit-content;
          padding: 10px 22px;
          background: #22c55e;
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
        }

        .progress {
          margin-top: 12px;
          height: 6px;
          background: #e5e7eb;
          border-radius: 999px;
          overflow: hidden;
        }
        .progress div {
          height: 100%;
          background: #3b82f6;
        }

        .table-wrap {
          margin-top: 24px;
          overflow-x: auto;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
        }
        th, td {
          padding: 10px;
          border-bottom: 1px solid #e5e7eb;
          text-align: center;
        }
        thead {
          background: #3b82f6;
          color: white;
        }

        .pagination {
          margin-top: 14px;
          display: flex;
          justify-content: center;
          gap: 12px;
          align-items: center;
        }
      `}</style>
    </div>
  );
}
