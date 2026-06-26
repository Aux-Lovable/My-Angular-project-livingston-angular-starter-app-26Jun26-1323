import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClearancesGrid } from './clearances-grid';

describe('ClearancesGrid', () => {
  let component: ClearancesGrid;
  let fixture: ComponentFixture<ClearancesGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClearancesGrid],
    }).compileComponents();

    fixture = TestBed.createComponent(ClearancesGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
