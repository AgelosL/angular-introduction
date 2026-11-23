import { Component, Input } from '@angular/core';
import { Person } from '../../shared/interfaces/person';

@Component({
  imports: [],
  selector: 'app-step3-person-table',
  styleUrl: './step3-person-table.css',
  templateUrl: './step3-person-table.html',
})
export class Step3PersonTable {
  @Input() person: Person | undefined
}
