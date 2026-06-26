import { Component } from '@angular/core';
import { GridModule } from '@progress/kendo-angular-grid';
import { PillBadgeComponent, PillBadgeVariant } from '../pill-badge/pill-badge';

interface Clearance {
  entryNo: string;
  cargoControlNo: string;
  status: 'In progress' | 'On hold' | 'Completed';
  currentMilestone: string;
}

@Component({
  selector: 'app-clearances-grid',
  imports: [GridModule, PillBadgeComponent],
  templateUrl: './clearances-grid.html',
  styleUrl: './clearances-grid.scss',
})
export class ClearancesGridComponent {
  readonly statusVariant: Record<string, PillBadgeVariant> = {
    'In progress': 'info',
    'On hold': 'warning',
    'Completed': 'success',
  };
  gridData: Clearance[] = [
    { entryNo: '76982246605-1', cargoControlNo: '62640058235496', status: 'In progress', currentMilestone: 'Entry summary accepted' },
    { entryNo: '80450934961-2', cargoControlNo: '87423695005418', status: 'On hold', currentMilestone: 'Customs certified' },
    { entryNo: '54800686815-3', cargoControlNo: '32580774621855', status: 'In progress', currentMilestone: 'Documents received' },
    { entryNo: '95147835261-4', cargoControlNo: '88486257036645', status: 'Completed', currentMilestone: 'Release submitted' },
    { entryNo: '66571389610-5', cargoControlNo: '44578436927011', status: 'In progress', currentMilestone: 'One USG received' },
    { entryNo: '12457879612-6', cargoControlNo: '79864531287500', status: 'Completed', currentMilestone: 'Release submitted' },
    { entryNo: '54123758444-7', cargoControlNo: '63256811507412', status: 'Completed', currentMilestone: 'Customs accepted' },
    { entryNo: '76982243605-8', cargoControlNo: '62640058235496', status: 'In progress', currentMilestone: 'Entry summary accepted' },
    { entryNo: '80425094961-9', cargoControlNo: '87423695005418', status: 'On hold', currentMilestone: 'Customs certified' },
    { entryNo: '54800658815-10', cargoControlNo: '32580774621855', status: 'In progress', currentMilestone: 'Documents received' },
  ];
}