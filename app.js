require('dotenv').config();
const express = require('express');
const path = require("path");
const cors = require('cors');
const morgan = require('morgan');

const bodyParser = require('body-parser');
// const rateLimit = require('express-rate-limit');

const userRoutes = require("./routes/user.routes");
const organizationRoutes=require('./routes/organization.routes')
const deviceRoutes = require('./routes/device.routes');
const loginRoute = require("./routes/authentication.routes");
const licenceRoute=require("./routes/licence.routes")

const app = express();
app.set('trust proxy', 1); 
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(bodyParser.json());


app.get("/status",(req,res)=>{
  res.send("Server is Running!");
});

// app.use(express.static(path.join(__dirname, "storage")));




// Define rate limiting middleware
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100, // Limit each IP to 100 requests per windowMs
//   message: { status: false, message: "Too many requests, please try again later." },
//   headers: true, // Send rate limit info in headers
//   standardHeaders: true, // Include rate limit headers
//   legacyHeaders: false, // Disable deprecated headers
// });

// Apply rate limiting to all requests
// app.use(limiter);


// Use morgan to log requests
app.use(morgan('combined')); // Predefined format: 'combined', 'dev', 'short', 'tiny'

// Custom logging format (optional)
app.use(morgan(':method :url :status :res[content-length] - :response-time ms'));




app.use('/api/users', userRoutes);
app.use('/api/organization',organizationRoutes)
app.use('/api/device', deviceRoutes);
app.use("/api/auth", loginRoute);
app.use('/api/licence',licenceRoute);

app.use(express.static(path.join(__dirname, "public")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public","index.html"));
});



app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


