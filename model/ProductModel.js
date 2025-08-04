import mongoose from 'mongoose';


const productSchemaRules={
     name: {
        type: String,
        //error handling
        required: [true,"Kindly give the name of the product"],
        unique:[true,"Product Name Should be unique"],
        maxlength: [40, "Your Product name should be less than 40 characters"]
    },
    price:{
        type:Number,
        required:[true,"Kindly pass the price of the Product"],
        validate:{
            validator: function(){
               return this.price > 0;
            },
            message: "Price cannot be negative"
        }
    },
    categories:{
        type:String,
        required:[true,"Kindly mention the category of the Product"]
    },
    productImages:{
        type:[String]
    },
    averageRating:{
        type: Number
    },
    discount:{
        type: Number,
        validate:{
            validator: function(){
                return this.discount < this.price
            },
            message:"Discount should always be less than actual price"
        }
    },
    description:{
        type:String,
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }
}


const productSchema = new mongoose.Schema(productSchemaRules);

const ProductModel = mongoose.model("productModel",productSchema)

export default ProductModel