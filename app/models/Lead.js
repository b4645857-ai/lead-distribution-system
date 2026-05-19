import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema({
  customerName: String,
  phoneNumber: String,
  city: String,
  agent: String,
});

export default mongoose.models.Lead ||
mongoose.model("Lead", LeadSchema);