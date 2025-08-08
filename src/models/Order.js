import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const OrderShema = new mongoose.Schema({
user :{
    type: mongoose.Schema.Types.ObjectId,
    ref : "User",
    required: true
},
orderNumber:{
    type: String,
    default: ()=>uuidv4()
},
cartItems : {
    type: [
        {
            product : {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },
            quantity: {
                type: Number
            },
        },
    ],
    required: true
},
totalPrice: {
    type: Number,
    required: true
},
orderStatus: {
type: String,
enum: ["Pending", "confirmed","Shipped", "Delivered"],
default: "Pending"
},
paymentMethod: {
    type: String,
    enum: ["KHALTI", "COD"],
    required: true
},
paymentStatus:{
    type: String,
    enum: ["Paid", "UnPaid"],
    default: "UnPaid"
},
orderDate: {
type: Date,
default: Date.now()
},
address:{
    type: String,
    required: true
},
phone :{
    type: String,
    required: true
},
pidx: {
    type: String
}


},{timestamps: true
});



const Order = mongoose.model("Order",OrderShema);

export default Order;