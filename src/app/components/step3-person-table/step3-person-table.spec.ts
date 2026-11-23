import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Step3PersonTable } from './step3-person-table';

describe('Step3PersonTable', () => {
  let component: Step3PersonTable;
  let fixture: ComponentFixture<Step3PersonTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Step3PersonTable],
    }).compileComponents();

    fixture = TestBed.createComponent(Step3PersonTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
