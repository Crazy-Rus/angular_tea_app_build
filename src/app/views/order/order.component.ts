import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { textValidation } from 'src/app/shared/directives/validation.directive';
import { OrderService } from 'src/app/core/services/order.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss']
})
export class OrderComponent implements OnInit, OnDestroy {
  orderForm = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      textValidation('^[a-zA-Zа-яА-ЯёЁ]+$')
    ]),
    last_name: new FormControl('', [
      Validators.required,
      textValidation('^[a-zA-Zа-яА-ЯёЁ]+$')
    ]),
    phone: new FormControl('', [
      Validators.required,
      textValidation('^[+]?[0-9]{11}$')
    ]),
    country: new FormControl('', [
      Validators.required,
      textValidation('^[a-zA-Zа-яА-ЯёЁ\\s\\-]+$')
    ]),
    zip: new FormControl('', Validators.required),
    product: new FormControl(''),
    address: new FormControl('', [
      Validators.required,
      textValidation('^[a-zA-zа-яА-ЯёЁ0-9\\s\\-/]+$')
    ]),
    comment: new FormControl('')
  });

  get name() {
    return this.orderForm.get('name');
  }

  get last_name() {
    return this.orderForm.get('last_name');
  }

  get phone() {
    return this.orderForm.get('phone');
  }

  get country() {
    return this.orderForm.get('country');
  }

  get zip() {
    return this.orderForm.get('zip');
  }

  get address() {
    return this.orderForm.get('address');
  }

  showSuccess: boolean = false;
  isLoading: boolean = false;
  showError: boolean = false;
  private subscriptionOrder: Subscription | null = null;

  constructor(
    private activatedRoute: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    const product = this.activatedRoute.snapshot.queryParams['product'];

    if (product) {
      this.orderForm.patchValue({
        product: product
      });
    }
    this.orderForm.get('product')?.disable();
  }

  ngOnDestroy(): void {
    this.subscriptionOrder?.unsubscribe();
  }

  subForm() {
    // console.log(this.orderForm.valid);
    if (this.orderForm.invalid) {
      Object.keys(this.orderForm.controls).forEach((key) => {
        this.orderForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    this.showError = false;

    const data = this.orderForm.getRawValue();
    this.subscriptionOrder = this.orderService.createOrder(data).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success === 1) {
          this.showSuccess = true;
          this.orderForm.reset();
        } else {
          this.showError = true;
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.showError = true;
        console.log(error);
      }
    });
  }
}
