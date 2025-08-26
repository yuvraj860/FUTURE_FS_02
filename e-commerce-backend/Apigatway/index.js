import express from "express";
import expressProxy from "express-http-proxy";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // 👈 make sure env is loaded

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", process.env.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.use("/user", expressProxy(process.env.AUTH_SERVICE_URL));
app.use(
  "/product",
  expressProxy(process.env.PRODUCT_SERVICE_URL, {
    proxyReqBodyDecorator: function (bodyContent, srcReq) {
      return bodyContent;
    },
    limit: "50mb"
  })
);
app.use("/cart", expressProxy(process.env.CART_SERVICE_URL));
app.use("/order", expressProxy(process.env.ORDER_SERVICE_URL));

app.listen(process.env.PORT, () => {
    console.log(`✅ Gateway running at http://localhost:${process.env.PORT}`);
});
