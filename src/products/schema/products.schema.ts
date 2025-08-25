import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({timestamps: true, versionKey: false})
export class Product extends Document {
    @Prop()
    title: string

    @Prop()
    desc: string

    @Prop()
    price: string
}

export const ProductSchema = SchemaFactory.createForClass(Product)