import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function ScannerTab() {
  useEffect(() => {
    let scanner; // define outside so we can clear properly

    const initializeScanner = () => {
      if (!document.getElementById("reader")) return; // avoid multiple inits

      scanner = new Html5QrcodeScanner("reader", {
        qrbox: { width: 250, height: 250 },
        fps: 10,
      });

      scanner.render(success, error);
    };

    function success(result) {
      try {
        const student = JSON.parse(result);
        const records = JSON.parse(localStorage.getItem("records")) || [];
        const time = new Date().toLocaleString();
        records.push({ ...student, timestamp: time });
        localStorage.setItem("records", JSON.stringify(records));
        alert(`✅ Marked ${student.name} (${student.roll}) at ${time}`);
        scanner.clear(); // stop camera after successful scan
      } catch {
        alert("❌ Invalid QR data!");
      }
    }

    function error(err) {
      // Ignore continuous scan errors
    }

    initializeScanner();

    return () => {
      if (scanner) {
        scanner.clear().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="tab scanner">
      <h2>QR Scanner</h2>
      <div id="reader" style={{ width: "320px", margin: "auto" }}></div>
    </div>
  );
}
