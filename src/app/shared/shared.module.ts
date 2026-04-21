import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ShortDescriptionPipe } from './pipes/short-description.pipe';

@NgModule({
  declarations: [
    FooterComponent,
    HeaderComponent,
    ShortDescriptionPipe,
    ProductCardComponent
  ],
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  exports: [
    FooterComponent,
    HeaderComponent,
    ShortDescriptionPipe,
    ProductCardComponent
  ]
})
export class SharedModule {}
