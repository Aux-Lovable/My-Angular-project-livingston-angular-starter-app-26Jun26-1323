import { Component, computed, input } from '@angular/core';

export type PillBadgeVariant = 'info' | 'success' | 'warning' | 'danger' | 'dark';

@Component({
  selector: 'app-pill-badge',
  template: `<span [class]="badgeClasses()"><ng-content /></span>`,
})
export class PillBadgeComponent {
  variant = input<PillBadgeVariant>('info');

  protected badgeClasses = computed(() => {
    const v = this.variant();
    return v === 'dark'
      ? 'badge rounded-pill text-bg-dark'
      : `badge rounded-pill bg-${v}-subtle text-${v}-emphasis`;
  });
}
