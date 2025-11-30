import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { productModel } from './Model/product';
import { faEdit } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularCrudApp');

  productForm: FormGroup = new FormGroup({});
  productObj: productModel = new productModel();
  productList: productModel[] = [];

  constructor() {
    this.createForm();
    const oldData = localStorage.getItem('productData');
    if (oldData != null) {
      const parseData = JSON.parse(oldData);
      this.productList = parseData;
    }
  }

  createForm() {
    this.productForm = new FormGroup({
      productId: new FormControl(this.productObj.productId),
      productName: new FormControl(this.productObj.productName,Validators.required),
      productCategory: new FormControl(this.productObj.productCategory,Validators.required),
      productPrice: new FormControl(this.productObj.productPrice,Validators.required),
      productDetails: new FormControl(this.productObj.productDetails,Validators.required)
    })
  }

  onSave() {
    const oldData = localStorage.getItem("productData");
    if (oldData != null) {
      const parseData = JSON.parse(oldData);
      this.productForm.controls['productId'].setValue(parseData.length + 1);
      this.productList.unshift(this.productForm.value);
    } else {
      this.productList.unshift(this.productForm.value);
      localStorage.setItem('productData', JSON.stringify(this.productList));

    }
    this.onReset();
  }

  onEdit(item: productModel) {

    this.productObj = item;
    this.createForm();
  }

  onDelete(id: any) {
    const isDelete = confirm("Are you sure want to delete?");
    if (isDelete) {
      const index = this.productList.findIndex(e => e.productId == id)
      this.productList.splice(index, 1);
      localStorage.setItem('productData', JSON.stringify(this.productList));
    }
  }

  onUpdate() {
    const rec = this.productList.find(m => m.productId == this.productForm.controls['productId'].value);
    if (rec?.productId != undefined) {
      rec.productName = this.productForm.controls['productName'].value;
      rec.productPrice = this.productForm.controls['productPrice'].value;
      rec.productCategory = this.productForm.controls['productCategory'].value;
      rec.productDetails = this.productForm.controls['productDetails'].value;
    }
    localStorage.setItem('productData', JSON.stringify(this.productList));
    this.onReset();
  }

  onReset(){
    this.productObj = new productModel();
    this.createForm();
  }
}

