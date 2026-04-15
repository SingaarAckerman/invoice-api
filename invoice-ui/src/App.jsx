import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Preview from "./Preview";

const toDateInputValue = (value) => {
  if (!value) return "";

  const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;
  if (isoDatePattern.test(value)) return value;

  const dateParts = value.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
  if (!dateParts) return "";

  const [, day, month, year] = dateParts;
  return `${year}-${month}-${day}`;
};

function FormPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const saved = state || null;
  const rowStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "8px",
  };
  const labelStyle = {
    width: "140px",
    textAlign: "right",
  };
  const inputStyle = {
    width: "180px",
  };
  const actionStyle = {
    marginTop: "20px",
  };
  const actionButtonStyle = {
    marginRight: "10px",
    padding: "6px 12px",
    background: "#fff",
    border: "1px solid #000",
    color: "#000",
    cursor: "pointer",
  };
  const clearForm = () => {
    document.getElementById("invoice_no").value = "";
    document.getElementById("date").value = "";
    document.getElementById("buyer_name").value = "";
    document.getElementById("buyer_address").value = "";
    document.getElementById("gstin").value = "";
    document.getElementById("vehicle_no").value = "";
    document.getElementById("delivery_place").value = "";
    document.getElementById("e_way_bill_no").value = "";
    document.getElementById("description").value = "";
    document.getElementById("hsn_code").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("rate").value = "";
    document.getElementById("tcs").checked = false;
    document.getElementById("unit").value = "";
  };

  useEffect(() => {
    if (!saved) return;
    document.getElementById("invoice_no").value = saved.invoice_no || "";
    document.getElementById("date").value = saved.date_for_input || toDateInputValue(saved.date);
    document.getElementById("buyer_name").value = saved.buyer_name || "";
    document.getElementById("buyer_address").value = saved.buyer_address || "";
    document.getElementById("gstin").value = saved.gstin || "";
    document.getElementById("vehicle_no").value = saved.vehicle_no || "";
    document.getElementById("delivery_place").value = saved.delivery_place || "";
    document.getElementById("e_way_bill_no").value = saved.e_way_bill_no || "";
    document.getElementById("description").value = saved.description || "";
    document.getElementById("hsn_code").value = saved.hsn_code || "";
    document.getElementById("quantity").value = saved.quantity || "";
    document.getElementById("rate").value = saved.rate || "";
    document.getElementById("tcs").checked = saved.tcs_ind === true;
    document.getElementById("unit").value = saved.unit || "";

    if (state) {
      navigate("/", { replace: true, state: null });
    }
  }, [navigate, saved, state]);

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
        <h2>Invoice Form</h2>
        <br />
        <div style={{ display: "inline-block", textAlign: "left" }}>
          <label style={rowStyle}>
            <span style={labelStyle}>Invoice Number:</span>
            <input id="invoice_no" placeholder="Invoice No" style={inputStyle} />
          </label>
          <label style={rowStyle}>
            <span style={labelStyle}>Date:</span>
            <input
              id="date"
              type="date"
              style={inputStyle}
              onChange={(event) => event.currentTarget.blur()}
            />
          </label>
        </div>
        <div style={{ display: "flex", gap: "40px", justifyContent: "center", alignItems: "flex-start" }}>
        <div style={{ textAlign: "left" }}>
        <h4 style={{ marginLeft: "18px" }}>Buyer Details:</h4>
        <label style={rowStyle}>
          <span style={labelStyle}>Buyer Name:</span>
          <input id="buyer_name" placeholder="Buyer Name" style={inputStyle} />
        </label>
        <label style={rowStyle}>
          <span style={labelStyle}>Buyer Address:</span>
          <input id="buyer_address" placeholder="Buyer Address" style={inputStyle} />
        </label>
        <label style={rowStyle}>
          <span style={labelStyle}>Buyer GSTIN:</span>
          <input id="gstin" placeholder="Buyer GSTIN" maxLength="15" style={inputStyle} />
        </label>
        </div>
        <div style={{ textAlign: "left" }}>
        <h4>Delivery Details:</h4>
        <label style={rowStyle}>
          <span style={labelStyle}>Vehicle Number:</span>
          <input id="vehicle_no" placeholder="Vehicle Number" style={inputStyle} />
        </label>
        <label style={rowStyle}>
          <span style={labelStyle}>Delivery Place:</span>
          <input id="delivery_place" placeholder="Delivery Place" style={inputStyle} />
        </label>
        <label style={rowStyle}>
          <span style={labelStyle}>E-Way Bill Number:</span>
          <input id="e_way_bill_no" placeholder="E-Way Bill Number" style={inputStyle} />
        </label>
        </div>
        </div>
        <div style={{ display: "inline-block", textAlign: "left" }}>
        <h4 style={{ marginLeft: "30px" }}>Item Details:</h4>
        <label style={rowStyle}>
          <span style={labelStyle}>Description:</span>
          <input id="description" placeholder="Description" style={inputStyle} />
        </label>
        <label style={rowStyle}>
          <span style={labelStyle}>HSN Code:</span>
          <input id="hsn_code" placeholder="HSN Code" style={inputStyle} />
        </label>
        <label style={rowStyle}>
          <span style={labelStyle}>Unit:</span>
          <input id="unit" placeholder="Unit (e.g., bag, kg, mt etc.)" style={inputStyle} />
        </label>
        <label style={rowStyle}>
          <span style={labelStyle}>Quantity:</span>
          <input id="quantity" placeholder="Quantity" style={inputStyle} />
        </label>
        <label style={rowStyle}>
          <span style={labelStyle}>Rate:</span>
          <input id="rate" placeholder="Rate" style={inputStyle} />
        </label>
        <label style={{ ...rowStyle, marginBottom: "0" }}>
          <span style={labelStyle}></span>
          <input type="checkbox" id="tcs" /> TCS
        </label>
        </div>
        <br />
        <br />
        <div style={actionStyle}>
          <button
            style={actionButtonStyle}
            onClick={async () => {
              try {
                const gstinInput = document.getElementById("gstin");
                const gstin = gstinInput.value.trim();

                if (gstin.length !== 15) {
                  alert("Please provide a 15-character Buyer GSTIN.");
                  gstinInput.focus();
                  return;
                }

                const payload = {
                  invoice_no: Number(document.getElementById("invoice_no").value),
                  date: document.getElementById("date").value,
                  buyer_name: document.getElementById("buyer_name").value,
                  buyer_address: document.getElementById("buyer_address").value,
                  gstin,
                  vehicle_no: document.getElementById("vehicle_no").value,
                  delivery_place: document.getElementById("delivery_place").value,
                  e_way_bill_no: document.getElementById("e_way_bill_no").value,
                  description: document.getElementById("description").value,
                  hsn_code: document.getElementById("hsn_code").value,
                  unit: document.getElementById("unit").value,
                  quantity: parseFloat(document.getElementById("quantity").value),
                  rate: parseFloat(document.getElementById("rate").value),
                  tcs_ind: document.getElementById("tcs").checked,
                };
                const res = await fetch("http://127.0.0.1:8000/invoice", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(payload),
                });
                const result = await res.json();
                console.log("API RESPONSE:", result);
                if (!res.ok) {
                  alert("API Error");
                  return;
                }
                const previewData = {
                  ...payload,
                  ...result,
                  date_for_input: payload.date,
                };
                // 👉 Navigate to preview page
                navigate("/preview", { state: previewData });
              } catch (error) {
                console.error("ERROR:", error);
                alert("Something went wrong. Check console.");
              }
            }}
          >
            Preview
          </button>
          <button
            style={{ ...actionButtonStyle, marginRight: 0 }}
            onClick={() => {
              clearForm();
              navigate("/", { replace: true, state: null });
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/preview" element={<Preview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
