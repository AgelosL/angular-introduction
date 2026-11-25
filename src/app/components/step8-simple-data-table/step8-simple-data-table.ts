import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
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
  @Output() personClicked = new EventEmitter<Person>();

  sortOrder = {
    firstname: 'none',
    lastname: 'none',
    email: 'none'
  }


  ngOnChanges(changes: SimpleChanges) {
    console.log("Data Changes:", changes['data'])
    // if (changes['data'] && this.data) {
    //   this.sortData('firstname')
    // }
  }

  sortedBy?: keyof Person = undefined;

  sortData(sortKey: keyof Person): void {

    if (sortKey !== this.sortedBy) {
      this.data = sortBy(this.data, sortKey)
      console.log("SortOrder", sortKey, 'Ascending')
      this.sortedBy = sortKey;
    } else {
      this.data = sortBy(this.data, sortKey).reverse();
      this.sortedBy = undefined
      console.log("SortOrder_2", sortKey, 'Descending')
    }
  }


  // sortData(sortKey: keyof Person): void {
  //   console.log("SortOrder_1", sortKey, this.sortOrder)
  //   if (this.sortOrder[sortKey] === 'asc') {
  //     this.sortOrder[sortKey] = 'desc';
  //     this.data = sortBy(this.data, sortKey).reverse();
  //     console.log("SortOrder_2", sortKey, this.sortOrder)
  //   } else {
  //     this.sortOrder[sortKey] = 'asc';
  //     this.data = sortBy(this.data, sortKey)
  //     console.log("SortOrder", sortKey, this.sortOrder)
  //   }
  //   for (let key in this.sortOrder) {
  //     if (key!) {
  //       this.sortOrder[key as keyof Person] = 'none'
  //     }
  //   }
  // }

  onPersonClicked(person: Person) {
    // console.log(person)
    this.personClicked.emit(person);
  }
}
