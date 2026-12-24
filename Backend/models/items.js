const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    overview: {
        type: String,
        trim: true,
        default: ''
    },
    composition: {
        type: String,
        trim: true,
        default: ''
    },
    benefits: {
        type: [String],
        default: []
    },
    dosageForm: {
        type: String,
        trim: true,
        default: ''
    },
    packaging: {
        type: String,
        trim: true,
        default: ''
    },
    images: {
        type: [String],
        default: [],
        validate: [arrayLimit, '{PATH} exceeds the limit of 3']
    }
}, { timestamps: true });

function arrayLimit(val) {
    return Array.isArray(val) && val.length <= 3;
}

module.exports = mongoose.model('Item', itemSchema);