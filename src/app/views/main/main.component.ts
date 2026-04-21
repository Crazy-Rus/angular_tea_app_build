import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild
} from '@angular/core';
import { Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { Subscription, timer } from 'rxjs';

@Component({
  selector: 'main-component',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent implements OnInit, OnDestroy {
  private modalSubscription: Subscription | null = null;

  @ViewChild('modalContainer') modalContainer!: ElementRef;
  private bootstrapModal: bootstrap.Modal | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.modalSubscription = timer(10000).subscribe(() => {
      this.showModal();
    });
  }

  ngOnDestroy(): void {
    if (this.modalSubscription) {
      this.modalSubscription.unsubscribe();
    }
    this.closeModal();
  }

  private showModal(): void {
    if (this.modalContainer) {
      if (!this.bootstrapModal) {
        this.bootstrapModal = new bootstrap.Modal(
          this.modalContainer.nativeElement
        );
      }
      this.bootstrapModal.show();
    }
  }

  closeModal(): void {
    if (this.bootstrapModal) {
      this.bootstrapModal.hide();
    }
  }
}
