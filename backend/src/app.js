// Create Server 

const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors')
const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}))


app.use(cookieParser());
app.use(express.json());

const authRoutes = require('./routes/auth.routes');
app.use('/api/auth',authRoutes)

const foodRoutes = require('./routes/food.routes')
app.use('/api/food' , foodRoutes)

const foodPartnerRoutes = require('./routes/food-partner.routes')
app.use('/api/food-partner' , foodPartnerRoutes)


module.exports = app;