
import express from "express";
import bodyParser from "body-parser";
import { logger,validateShortenRequest,checkShortcode } from "./middleware.js";

const app=express();
app.use(bodyParser.json());
const PORT=3000;
const BASE_URL=`http://localhost:${PORT}/`;
let store={};
app.use(logger);
app.post("/shorten",validateShortenRequest,(req,res) =>{
  const {url,validity,shortcode}=req.body;
  const expiry=new Date(Date.now()+validity*60*1000);
  store[shortcode] ={url,expiry};
  return res.json({
    shortlink: BASE_URL+shortcode,
    expiry
  });
});
app.get("/:shortcode",checkShortcode(store),(req, res) => {
  return res.redirect(req.entry.url);
});
app.listen(PORT, () =>console.log(`Server running on ${BASE_URL}`));