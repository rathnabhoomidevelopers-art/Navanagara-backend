const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    seniority_no: {
      type: String,
      required: true,
      unique: true,
    },
    aadharnumber: {
      type: Number,
      required: true,
    },
    applicationno: {
      type: Number,
      required: true,
    },
    membershiptype: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    dob: {
      type: Date,
      required: true,
    },
    membershipday: String,
    membershipfees: {
      type: Number,
      required: true,
    },
    father: String,
    birthplace: String,
    mobile: {
      type: Number,
      required: true,
    },
    alternatemobile: Number,
    email: String,
    alternateemail: String,
    permanentaddress: String,
    correspondenceaddress: String,
    nomineename: String,
    nomineenumber: Number,
    nomineeage: String,
    nomineerelationship: String,
    nomineeaddress: String,
    agreetermsconditions: {
      type: Boolean,
      default: false,
    },
    agreecommunication: {
      type: Boolean,
      default: false,
    },
    image: {
      type: String,
      default: null,
    },
    pancard: {
      type: String,
      default: null,
    },
    aadharcard: {
      type: String,
      default: null,
    },
    // Project chosen in Add Member (the seniority code can be typed manually,
    // so the project can no longer be derived from the code alone)
    projectname: { type: String, default: "" },
    // Membership fee payment details entered in Add Member
    membership_transactionid: { type: String, default: "" },
    membership_bank: { type: String, default: "" },
    membership_branch: { type: String, default: "" },
    applicationdoc: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Member", memberSchema, "membership");