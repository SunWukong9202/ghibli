import { Component, output } from '@angular/core';

@Component({
  selector: 'app-actions',
  imports: [],
  templateUrl: './actions.html',
  styleUrl: './actions.css'
})
export class Actions {
  deleteAll = output<void>();
  reload = output<void>();
  orderAsc = output<void>();
  invert = output<void>();

  onDeleteAll() {
    this.deleteAll.emit();
  }

  onReload() {
    this.reload.emit();
  }

  onOrderAsc() {
    this.orderAsc.emit();
  }

  onInvert() {
    this.invert.emit();
  }
}
