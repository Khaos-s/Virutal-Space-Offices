const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }, // who booked
  officeSpace: { type: mongoose.Schema.Types.ObjectId, ref: "officeSpace", required: true }, // what room
  date: { type: Date, required: true },
  startTime: { type: String, required: true }, // "10:00"
  endTime: { type: String, required: true },   // "12:00"
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" }
});

const bookingModel = mongoose.models.Booking || mongoose.model("booking", bookingSchema);
export default bookingModel;
