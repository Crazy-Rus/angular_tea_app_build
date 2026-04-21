import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription, switchMap, tap } from 'rxjs';
import { ProductService } from 'src/app/core/services/product.service';
import { SearchService } from 'src/app/core/services/search.service';
import { ProductType } from 'src/types/product.type';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss']
})
export class CatalogComponent implements OnInit, OnDestroy {
  public products: ProductType[] = [];
  private subscription: Subscription | null = null;
  loading: boolean = false;
  showText = false;

  public searchQuery: string = '';

  constructor(
    private productService: ProductService,
    private router: Router,
    private searchService: SearchService
  ) {}

  ngOnInit(): void {
    this.loading = true;
    // this.subscription = this.productService
    //   .getProducts()
    //   .pipe(
    //     tap(() => {
    //       this.loading = false;
    //     })
    //   )
    //   .subscribe({
    //     next: (data) => {
    //       this.products = data;
    //     },
    //     error: (error) => {
    //       console.log(error);
    //       this.router.navigate(['/']);
    //     }
    //   });
    this.subscription = this.searchService.search$
      .pipe(
        tap((query: string) => {
          this.searchQuery = query;
          this.loading = true;
        }),
        switchMap((query: string) => {
          return this.productService.getProducts(query);
        }),
        tap(() => (this.loading = false))
      )
      .subscribe({
        next: (data) => {
          this.products = data;
          if (data.length === 0) {
            this.showText = true;
          } else {
            this.showText = false;
          }
        },
        error: (error) => {
          console.log(error);
          this.loading = false;
          this.router.navigate(['/']);
        }
      });
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
    this.searchService.updateSearch('');
  }
}
