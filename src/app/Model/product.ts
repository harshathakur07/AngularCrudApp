export class productModel
{

    productId : number;
    productName : string;
    productCategory : string;
    productPrice : number;
    productDetails :string;

    constructor(){
        this.productId = 1;
        this.productName = '';
        this.productPrice = 0;
        this.productCategory = '';
        this.productDetails ='';
    }

}