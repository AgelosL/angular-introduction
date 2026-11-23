import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-step5-event-bind',
  styleUrl: './step5-event-bind.css',
  templateUrl: './step5-event-bind.html',
})
export class Step5EventBind {
  public times: number = 0;
  private lakis: string = ";;;;;";

  incrementTimes() {
    this.times++;
  }

  decrementTimes() {
    this.times--;
  }
}
