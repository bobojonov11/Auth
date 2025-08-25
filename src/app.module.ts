import { Module } from '@nestjs/common';
import { MongooseModule, MongooseModuleOptions } from '@nestjs/mongoose';
import { ProductsModule } from './products/products.module';

@Module({
    imports: [MongooseModule.forRoot(
        "mongodb+srv://temurbekbobojonov35:erTSexOwlbVcYszV@cluster0.wtvvaco.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
        {
            useNewUrlParser: true,
            useUnifiedTopology: true
        } as MongooseModuleOptions
    ), ProductsModule],
    controllers: [],
    providers: [],
})
export class AppModule { }