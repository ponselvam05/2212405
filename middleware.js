export function logger(req,next) {
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`,
    req.method ==="POST" ? `Body: ${JSON.stringify(req.body)}` : ""
  );
  next();
}
export function validateShortenRequest(req,res,next) {
  const {url,validity,shortcode}=req.body;
  if (!url||!validity||!shortcode) {
    return res.status(400).json({error: "url, validity, and shortcode are required"});
  }
  next();
}
export function checkShortcode(store) {
  return function (req,res,next) {
    const { shortcode } = req.params;
    const entry = store[shortcode];

    if (!entry) {
      return res.status(404).json({error:"Shortcode not found"});
    }
    if (new Date()>entry.expiry) {
      delete store[shortcode];
      return res.status(410).json({error:"Link expired"});
    }
    req.entry = entry; 
    next();
  };
}