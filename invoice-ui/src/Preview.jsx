import { useLocation, useNavigate } from "react-router-dom";

const formatDateForDisplay = (value) => {
  if (!value) return "";

  const isoDateParts = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoDateParts) {
    const [, year, month, day] = isoDateParts;
    return `${day}-${month}-${year}`;
  }

  const displayDateParts = value.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
  if (displayDateParts) {
    const [, day, month, year] = displayDateParts;
    return `${day}-${month}-${year}`;
  }

  return value;
};

function Preview() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const data = state || null;
  const hasAmount = (amount) => Number(amount) !== 0;
  const hasDecimalAmount = (amount) => !Number.isInteger(Number(amount));

  if (!data) return <p>No data</p>;

  return (
    <div className="page">
      <style>
        {`
          body {
            background: #f5f5f5;
          }

          .page {
            color: #000;
          }

          .page {
            width: 210mm;
            min-height: 297mm;
            padding: 20mm;
            margin: auto;
            background: white;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
            color: #000;
          }

          .page h1, 
          .page h2, 
          .page h3, 
          .page p, 
          .page b {
            color: #000 !important;
          }

          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
          }

          .header h1 {
            margin: 0;
          }

          .header-right {
            text-align: right;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          .header-right p {
            margin: 2px 0;
            font-size: 18px;
          }

          .sub-header p {
            margin: 4px 0 0 0;
            font-size: 14px;
          }

          .middle-section {
            display: flex;
            align-items: stretch;
            justify-content: space-between;
            border: 2px solid #000;
            border-bottom: none;
            margin-bottom: 0;
          }

          .seller {
            width: 50%;
            padding: 10px;
          }

          .seller h3 {
            margin: 0 0 8px 0;
            font-weight: bold;
          }

          .company-details {
            width: 50%;
            padding: 10px;
            border-left: 2px solid #000;
          }

          .company-details p {
            display: grid;
            grid-template-columns: 60px 12px 1fr;
            align-items: start;
            margin: 4px 0;
            text-align: left;
          }

          .company-details-label {
            font-weight: bold;
          }

          .company-details-colon {
            text-align: center;
          }

          .company-details-value {
            padding-left: 4px;
          }

          .buyer-section {
            display: flex;
            align-items: stretch;
            justify-content: space-between;
            border: 2px solid #000;
            border-top: 2px solid #000;
            margin-bottom: 0;
          }

          .buyer-left {
            width: 50%;
            padding: 10px;
          }

          .buyer-right {
            width: 50%;
            padding: 10px;
            border-left: 2px solid #000;
          }

          .buyer-right p {
            display: grid;
            grid-template-columns: 175px 12px 1fr;
            align-items: start;
            margin: 4px 0;
            text-align: left;
          }

          .buyer-right-label {
            font-weight: bold;
          }

          .buyer-right-colon {
            text-align: center;
          }

          .buyer-right-value {
            padding-left: 4px;
          }

          .no-print button {
            margin-right: 10px;
            padding: 6px 12px;
            background: #fff;
            border: 1px solid #000;
            color: #000;
            cursor: pointer;
          }

          .no-print button:last-child {
            margin-right: 0;
          }

          .no-print {
            margin-top: 20px;
          }

          .bottom-section {
            display: flex;
            border: 2px solid #000;
            border-top: none;
            margin-top: 0;
          }

          .bank-details {
            width: 50%;
            padding: 10px;
          }

          .bank-details p {
            display: grid;
            grid-template-columns: 145px 12px 1fr;
            align-items: start;
            margin: 4px 0;
            text-align: left;
          }

          .bank-details-label {
            font-weight: bold;
          }

          .bank-details-colon {
            text-align: center;
          }

          .bank-details-value {
            padding-left: 4px;
          }

          .bank-header {
            display: block !important;
            text-align: center;
          }

          .tax-details {
            width: 50%;
            padding: 10px;
            border-left: 2px solid #000;
            text-align: right;
          }

          .tax-details p {
            display: flex;
            justify-content: space-between;
          }

          .amount-in-words-box {
            margin-top: 12px;
            padding: 10px;
            border: 1px solid #000;
            text-align: left;
          }

          .amount-in-words-box p {
            margin: 0;
            display: block;
          }

          .items-section {
            border: 2px solid #000;
            border-top: none;
            border-bottom: 1px solid #000;
          }

          .items-section table {
            width: 100%;
            border-collapse: collapse;
          }

          .items-section th,
          .items-section td {
            padding: 8px;
            text-align: center;
            border-right: 1px solid #000;
          }

          .items-section th:last-child,
          .items-section td:last-child {
            border-right: none;
          }

          .items-section tr {
            border-bottom: 1px solid #000;
          }

          .items-section thead tr {
            border-bottom: 1px solid #000;
          }

          .items-section th {
            font-weight: bold;
          }

          .declaration-section {
            padding: 15px 10px;
            min-height: 80px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          .signature {
            text-align: right;
            margin-top: 40px;
            font-weight: bold;
          }

          @media print {
            body {
              background: none;
            }

            .page {
              margin: 0;
              box-shadow: none;
              page-break-after: always;
            }

            .no-print {
              display: none;
            }
          }
        `}
      </style>
      <div className="header">
        <h1><b>TAX INVOICE</b></h1>
        <div className="header-right">
          <p><b>Invoice No.:</b> {data.invoice_number}</p>
          <p><b>Date:</b> {formatDateForDisplay(data.date)}</p>
        </div>
      </div>
      <div className="sub-header">
        <p>Rule 7 of GST rules 2017 and Section 31 of CGST Act 2017</p>
      </div>
      <div className="middle-section">
        <div className="seller">
          <h3>DHANISH TRADERS</h3>
          <p>Mekkamandapam - 629 166</p>
          <p>Kanyakumari District</p>
        </div>

        <div className="company-details">
          <p>
            <span className="company-details-label">Email</span>
            <span className="company-details-colon">:</span>
            <span className="company-details-value">dhanishtraders2023@gmail.com</span>
          </p>
          <p>
            <span className="company-details-label">PAN</span>
            <span className="company-details-colon">:</span>
            <span className="company-details-value">AJOPN2599N</span>
          </p>
          <p>
            <span className="company-details-label">GSTIN</span>
            <span className="company-details-colon">:</span>
            <span className="company-details-value">33AJOPN2599N1ZD</span>
          </p>
        </div>
      </div>
      <div className="buyer-section">
        <div className="buyer-left">
          <p><b>Name & Address of Buyer/Consignee:</b></p>
          <p>{data.buyer_name}</p>
          <p>{data.buyer_address}</p>
          <p><b>GSTIN:</b> {data.gstin}</p>
        </div>

        <div className="buyer-right">
          <p>
            <span className="buyer-right-label">Vehicle No.</span>
            <span className="buyer-right-colon">:</span>
            <span className="buyer-right-value">{data.vehicle_no}</span>
          </p>
          <p>
            <span className="buyer-right-label">Mode of Delivery</span>
            <span className="buyer-right-colon">:</span>
            <span className="buyer-right-value">by road</span>
          </p>
          <p>
            <span className="buyer-right-label">Freight Payment Terms</span>
            <span className="buyer-right-colon">:</span>
            <span className="buyer-right-value">by buyer</span>
          </p>
          <p>
            <span className="buyer-right-label">Place of Delivery</span>
            <span className="buyer-right-colon">:</span>
            <span className="buyer-right-value">{data.delivery_place}</span>
          </p>
          <p>
            <span className="buyer-right-label">E Way Bill No.</span>
            <span className="buyer-right-colon">:</span>
            <span className="buyer-right-value">{data.e_way_bill_no}</span>
          </p>
        </div>
      </div>
      <div className="items-section">
        <table>
          <thead>
            <tr>
              <th>Specification of Goods</th>
              <th>HSN Tariff Code</th>
              <th>Unit</th>
              <th>Quantity</th>
              <th>Price per Unit (in ₹)</th>
              <th>Gross price (in ₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{data.description}</td>
              <td>{data.hsn_code}</td>
              <td>{data.unit}</td>
              <td>{data.quantity}</td>
              <td>₹{data.rate}</td>
              <td>₹{data.gross_amount}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="bottom-section">
        <div className="bank-details">
          <p className="bank-header"><b>Bank Details:</b></p>
          <p>
            <span className="bank-details-label">Name of the Bank</span>
            <span className="bank-details-colon">:</span>
            <span className="bank-details-value">INDIAN OVERSEAS BANK</span>
          </p>
          <p>
            <span className="bank-details-label">Account Number</span>
            <span className="bank-details-colon">:</span>
            <span className="bank-details-value">353702000000117</span>
          </p>
          <p>
            <span className="bank-details-label">IFSC Code</span>
            <span className="bank-details-colon">:</span>
            <span className="bank-details-value">IOBA0003537</span>
          </p>
          <p>
            <span className="bank-details-label">Branch Name</span>
            <span className="bank-details-colon">:</span>
            <span className="bank-details-value">VERKILAMBI</span>
          </p>
        </div>

        <div className="tax-details">
          {hasAmount(data.gst) && <p><b>CGST 9%:</b> ₹{data.gst}</p>}
          {hasAmount(data.gst) && <p><b>SGST 9%:</b> ₹{data.gst}</p>}
          {hasAmount(data.igst) && <p><b>IGST 18%:</b> ₹{data.igst}</p>}
          {hasAmount(data.tcs) && <p><b>TCS 1%:</b> ₹{data.tcs}</p>}
          {hasDecimalAmount(data.total_amount) && <p><b>Total :</b> ₹{data.total_amount}</p>}
          {hasAmount(data.round_off) && <p><b>Round off:</b> ₹{data.round_off >= 0 ? `+${data.round_off}` : data.round_off}</p>}
          <hr />
          <h2 style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Grand Total:</span>
            <span>₹{data.grand_total}/-</span>
          </h2>
          <div className="amount-in-words-box">
            <p><b>Amount in Words:</b></p>
            <p>Rupees {data.amount_in_words || ""}</p>
          </div>
        </div>
      </div>
      <div className="declaration-section">
        <p>
          We declare that this invoice shows the actual price of the goods described and that all particulars are true & correct
        </p>
        <div className="signature">
          <p>Authorized Signature</p>
        </div>
      </div>

      <div className="no-print">
        <button onClick={() => window.print()}>Print</button>

        <button onClick={() => navigate("/", { state: data })}>
          Edit
        </button>
      </div>
    </div>
  );
}

export default Preview;
