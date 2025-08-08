import Order from "../models/Order.js";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const createOrder = async (req, res) => {
  try {
    const order = req.body;
    order.user = req.user.id;

    if (!order.paymentMethod) {
      throw new Error("payment method is required");
    }
    if (!order.cartItems) {
      throw new Error("order items is required");
    }
    if (!order.totalPrice) {
      throw new Error("total price is required");
    }

    if (order.paymentMethod === "KHALTI") {
      const options = {
        "return_url": "http://localhost:5173/dashboard",
        "website_url": "http://localhost:5173/",
        "amount": order.totalPrice * 100,
        "purchase_order_id": Date.now(),
        "purchase_order_name": "hello" + Date.now(),
      };

      const result = await axios.post(
        "https://dev.khalti.com/api/v2/epayment/initiate/",
        options,
        {
          headers: {
            Authorization: process.env.KHALTI_SECRET_KEY,
            "Content-Type": "application/json",
          },
        }
      );

      console.log(result.data);
      if(result.data.pidx){
        result.pidx = result.data.pidx
        const data = await Order.create(order);
        res.status(200).json({ message: "Khalti payment initiated payment processing",data : data, paymentUrl: result.data.payment_url });
      }
      } else {
        const data = await Order.create(order);
        res.status(200).json({ message: "Order created successfully", data });
      }
  } catch (error) {
    console.log(error.message);
    res.status(400).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const status = req.body.status;
    const id = req.params.id;

    if (!orderStatus) {
      throw new Error("OrderStatus is required");
    }

    const data = await Order.findByIdAndUpdate(id, { orderStatus }, { new: true });
    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ message: "error to update order status" });
  }
};

const updateKhaltiUpdatePaymentStatus = async (req, res) => {
  const { pidx, totalPrice } = req.body;
  const userId = req.user.id;

  const orderExist = await Order.findOne({ pidx });

  const result = await axios.post(
    "https://dev.khalti.com/api/v2/epayment/lookup/",
    { pidx },
    {
      headers: {
        Authorization: process.env.KHALTI_SECRET_KEY,
        "Content-Type": "application/json",
      },
    });
    res.status(200).send(result.data)
};


export { createOrder, updateProduct, updateKhaltiUpdatePaymentStatus };
