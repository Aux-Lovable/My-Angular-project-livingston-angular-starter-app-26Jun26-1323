import { Component, computed, input, output } from '@angular/core';
import { AlertVariant } from './alert';

export type AlertButtonSize = 'sm' | 'lg';

@Component({
  selector: 'app-alert-button',
  template: `
    <button [class]="buttonClasses()" (click)="clicked.emit()">
      <ng-content />
    </button>
  `,
  styleUrl: './alert-button.scss',
})
export class AlertButtonComponent {
  variant = input<AlertVariant>();
  size = input<AlertButtonSize>();
  className = input('');

  clicked = output<void>();

  protected buttonClasses = computed(() => {
    const classes = ['btn', `btn-alert-${this.variant()}`, 'text-nowrap'];
    if (this.size()) classes.push(`btn-${this.size()}`);
    if (this.className()) classes.push(this.className());
    return classes.join(' ');
  });
}
