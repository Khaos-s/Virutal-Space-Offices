import mongoose from "mongoose";

const officeSpaceSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }, // OfficeOwner
  name: { type: String, required: true }, // e.g. "Meeting Room A"
  description: { type: String, required: true },
  location: { type: String, required: true }, // City/Address
  roomType: { type: String, enum: ["Private Office", "Meeting Room", "Conference Hall", "Coworking Desk"], required: true },
  pricePerHour: { type: Number, required: true },
  capacity: { type: Number, required: true }, // how many people fit
  amenities: [{ type: String }], // e.g. ["Aircon", "WiFi", "Projector", "Whiteboard", "Chairs", "Tables"]
  images: [{ type: String }], // store image URLs
  rating: { type: Number, default: 0 }, // avg rating from users
  reviews: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
      comment: { type: String },
      stars: { type: Number, min: 1, max: 5 }
    }
  ],
  availability: [
    {
      date: { type: Date },
      isBooked: { type: Boolean, default: false }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

const officeSpaceModel = mongoose.models.OfficeSpace || mongoose.model("officeSpace", officeSpaceSchema);
export default officeSpaceModel;
