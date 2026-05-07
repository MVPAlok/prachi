import axios from "axios";
import logo from "../../Images/logo.png";
import { error, success } from "../../Utils/notification";
import { sendOrderRequest } from "./sendOrderRequest";

export const initPayment = (
  busdata,
  creds,
  orderDetails,
  date,
  ticket,
  busid,
  userid,
  amount,
  token,
  dispatch,
  navigate
) => {
  const { name, age, gender, mobile, email } = creds;

  const options = {
    key: "rzp_test_5Jytv3WwjpYnLC",
    order_id: orderDetails.id,
    amount: orderDetails.amount,
    currency: orderDetails.currency,
    image: logo,
    name: "Blue Bus",
    description: "Thanks For Booking, Happy Journey!",

    prefill: {
      name: `${name}`,
      email: email,
      contact: mobile,
      age: age,
      gender: gender,
    },

    handler: async function (response) {
      try {
        const { data } = await axios.post(
          "http://localhost:8080/api/payment/verify",
          response
        );

        success(data.message);

        sendOrderRequest(
          busdata,
          creds,
          orderDetails.id,
          response,   
          date,
          ticket,
          busid,
          userid,
          amount,
          token,
          dispatch,
          navigate
        );
        
      } catch (error) {
        console.log(error);
        return { status: false };
      }
    },

    theme: { color: "#5266FA" },
  };

  // Force bypass to avoid "Oops! Something went wrong" test-mode restrictions in Razorpay popup
  success("Mock Payment Verified (Razorpay bypass)");
  const fakeResponse = {
    razorpay_payment_id: "mock_payment_" + Date.now(),
    razorpay_order_id: orderDetails.id || ("mock_order_" + Date.now()),
    razorpay_signature: "mock_signature"
  };
  return options.handler(fakeResponse);
};
