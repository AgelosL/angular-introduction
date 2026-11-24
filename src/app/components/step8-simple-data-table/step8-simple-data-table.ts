import { Component, Input } from '@angular/core';
import { Person } from '../../shared/interfaces/person';
import { sortBy } from 'lodash-es';

@Component({
  imports: [],
  selector: 'app-step8-simple-data-table',
  styleUrl: './step8-simple-data-table.css',
  templateUrl: './step8-simple-data-table.html',
})
export class Step8SimpleDataTable {
  @Input() data: Person[] | undefined;

  sortOrder = {
    firstname: 'none',
    lastname: 'none',
    email: 'none'
  }

  sortData(sortKey: keyof Person): void {
    console.log("SortOrder_1", sortKey, this.sortOrder)
    if (this.sortOrder[sortKey] === 'asc') {
      this.sortOrder[sortKey] = 'desc';
      this.data = sortBy(this.data, sortKey).reverse();
      console.log("SortOrder_2", sortKey, this.sortOrder)
    } else {
      this.sortOrder[sortKey] = 'asc';
      this.data = sortBy(this.data, sortKey)
      console.log("SortOrder", sortKey, this.sortOrder)
    }
    for (let key in this.sortOrder) {
      if (key!) {
        this.sortOrder[key as keyof Person] = 'none'
      }
    }
  };
}
