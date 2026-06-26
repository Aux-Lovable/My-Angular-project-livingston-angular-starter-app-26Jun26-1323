import { Component, inject, signal, TemplateRef } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClearancesGridComponent } from '@app/components/clearances-grid/clearances-grid';
import { AlertComponent } from '@app/components/alert/alert';
import { AlertButtonComponent } from '@app/components/alert/alert-button';

@Component({
  selector: 'app-home',
  imports: [ClearancesGridComponent, AlertComponent, AlertButtonComponent],
  templateUrl: './home.html',
})
export class HomeComponent {
  private modalService = inject(NgbModal);

  showAlert = signal(true);

  open(content: TemplateRef<unknown>) {
    this.modalService.open(content, { centered: true });
  }
}