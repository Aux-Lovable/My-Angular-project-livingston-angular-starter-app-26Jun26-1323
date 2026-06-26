import { Component, computed, input, output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

export type AlertVariant = 'danger' | 'warning' | 'info' | 'success' | 'dark';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.html',
  styleUrl: './alert.scss',
  imports: [FontAwesomeModule],
})
export class AlertComponent {
  protected faXmark = faXmark;
  variant = input<AlertVariant>('info');
  isGlobal = input(false);
  dismissible = input(false);
  dismissed = output<void>();

  protected alertClasses = computed(() =>
    ['alert', `alert-${this.variant()}`, this.isGlobal() && 'alert-global']
      .filter(Boolean)
      .join(' '),
  );
}
