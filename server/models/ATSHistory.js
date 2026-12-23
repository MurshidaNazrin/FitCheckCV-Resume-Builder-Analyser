import mongoose from "mongoose";


const ATSHistorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    resumeName: {
        type: String,
        required: true
    },

    jobTitle: {
        type: String,
        default: ""
    },

    companyName: {
    type: String,
    default: ""
},

analysisResult: {
    type: mongoose.Schema.Types.Mixed,
    required: true
}
}, {timestamps: true, minimize: false });

const ATSHistory = mongoose.model("ATSHistory", ATSHistorySchema);


export default ATSHistory;