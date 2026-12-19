const mongoose = require("mongoose");

const receiptSchema = new mongoose.Schema(
  {
    membershipid: {
      type: String,
      required: true,
    },
    receipt_no: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: false, // Optional field for user email
    },
    projectname: String,
    date: {
      type: Date,
      required: true,
    },
    amountpaid: {
      type: Number,
      required: true,
    },
    bookingamount: {
      type: Number,
      default: 0,
    },
    mobilenumber: Number,
    totalreceived: {
      type: Number,
      default: 0,
    },
    paymentmode: String,
    paymenttype: String,
    transactionid: String,
    sitedimension: String, // ✅ Field for site dimensions
    created_by: String,
    bank: String,
    seniority_no: String,
    is_new_user: { type: Boolean, default: false }, // true if this was their very first receipt
    cancelled: { type: Boolean, default: false },
    cancelledAt: { type: Date },
    // Branch(es) of the bank(s), e.g. "Hebbal" or "Hebbal, HSR Layout"
    // (no default: "not set" on older receipts is different from "cleared")
    branch: { type: String },
    pdfUrl: { type: String, default: null }, // Cloudinary URL of the generated receipt PDF
    // Rows of the receipt as printed (address, payment rows, particulars, total).
    // Used to rebuild the PDF in the same layout after the receipt is edited.
    layout: { type: mongoose.Schema.Types.Mixed, default: null },
    // true once the receipt (or its site booking) was edited after the PDF was made:
    // the stored PDF then shows old details, so downloads rebuild it from current data
    pdfOutdated: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Receipt", receiptSchema);