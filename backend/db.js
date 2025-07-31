const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/paytm')

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50,
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50,
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
    },
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        minlength: 3,
        maxlength: 30
    }
});

const accountSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, // Reference to the User model
        ref: 'User', // This creates the reference, the reference ensures that the balance/accountmodel has a valid entry of balance only when User exists
        required: true,
    },
    balanceString: { // Storing with a precision of up to 4 digits after the decimal. The last four digits are always after the decimal point
        type: Number,
        required: true,
    },
});

const User = mongoose.model('User', userSchema);
const Account = mongoose.model('Account', accountSchema);

module.exports = {
    User,
    Account,
};