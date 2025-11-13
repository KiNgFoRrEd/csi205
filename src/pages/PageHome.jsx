import React from "react";

const PageHome = () => {
  const container = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #fafafa 0%, #e5e5e5 100%)",
    fontFamily: "'Kanit', sans-serif",
  };

  const profileCard = {
    background: "#fff",
    borderRadius: "16px",
    padding: "2rem",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
    maxWidth: "700px",
    width: "90%",
  };

  const avatar = {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid #000",
    boxShadow: "0 0 10px rgba(0, 0, 0, 0.2)",
    marginBottom: "1rem",
  };

  const infoBox = {
    background: "#f4f4f4",
    borderRadius: "12px",
    padding: "1rem",
    marginTop: "1.5rem",
    textAlign: "left",
    boxShadow: "inset 0 0 8px rgba(0,0,0,0.05)",
  };

  const sectionTitle = {
    color: "#111",
    borderBottom: "2px solid #000",
    display: "inline-block",
    marginBottom: "0.5rem",
    fontWeight: "600",
  };

  const fadeIn = {
    animation: "fadeIn 0.8s ease-in-out",
  };

  return (
    <div style={container}>
      <div style={{ ...profileCard, ...fadeIn }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <img
            src="public/picture/ตัวเอง.jpg"
            alt="รูปนักศึกษา"
            style={avatar}
            onError={(e) => (e.target.src = "https://via.placeholder.com/150")}
          />
        </div>

        <h2 style={{ color: "#000", marginBottom: "0.5rem" }}>นวมินทร์ รัตนเศวตศักดิ์</h2>
        <p style={{ fontSize: "1rem", color: "#333" }}>
          นักศึกษาชั้นปีที่ 2 – สาขาวิทยาการคอมพิวเตอร์
          <br />คณะเทคโนโลยีสารสนเทศ มหาวิทยาลัยศรีปทุม
        </p>

        <div style={infoBox}>
          <h4 style={sectionTitle}>ข้อมูลส่วนตัว</h4>
          <p><strong>รหัสนักศึกษา:</strong> 67164374</p>
          <p><strong>ชื่อ-สกุล:</strong> นวมินทร์ รัตนเศวตศักดิ์</p>
          <p><strong>สาขา:</strong> วิทยาการคอมพิวเตอร์</p>
          <p><strong>คณะ:</strong> เทคโนโลยีสารสนเทศ</p>
        </div>

        <div style={infoBox}>
          <h4 style={sectionTitle}>เป้าหมายในอนาคต</h4>
          <p>ต้องการหาเงินเลี้ยงชีพ ใช้ชีวิตอยู่บ้านสบายๆ</p>
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <button
            style={{
              backgroundColor: "#000",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#333")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#000")}
          >
            💬 ติดต่อฉัน
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default PageHome;
