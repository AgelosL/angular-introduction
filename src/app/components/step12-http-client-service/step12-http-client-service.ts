import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { JokeService } from '../../shared/services/joke.service';
import { Observable } from 'rxjs';
import { ChuckNorrisJoke, DadJoke } from '../../shared/interfaces/joke.interface';
import { CommonModule } from '@angular/common';

@Component({
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule
  ],
  selector: 'app-step12-http-client-service',
  styleUrl: './step12-http-client-service.css',
  templateUrl: './step12-http-client-service.html',
})

export class Step12HttpClientService {
  jokeService = inject(JokeService);
  dadJoke?: string;
  chuckNorrisJoke?: string;

  // Observable
  dadJoke$!: Observable<DadJoke>
  // Signal
  dadJokeSignal = this.jokeService.dadJoke;

  chuckNorrisJoke$!: Observable<ChuckNorrisJoke>


  refreshDadJoke() {
    // this.jokeService.getDadJoke().subscribe((data) => {
    //   // Without observable
    //   // this.dadJoke = data.joke;
    //   console.log(this.dadJoke);
    // })


    // Observable
    this.dadJoke$ = this.jokeService.getDadJoke();
    // this.dadJoke$.subscribe(data => {
    //   console.log(data.joke);
    // })

    // Signal
    // this.jokeService.getDadJoke().subscribe({
    //   next: (data => {
    //     console.log(data.joke);
    //     this.dadJokeSignal.set(data.joke);
    //   })
    // })
  }

  refreshChuckNorrisJoke() {
    // this.jokeService.getChuckNorrisJoke().subscribe((data) => {
    //   this.chuckNorrisJoke = data.value;
    //   console.log(this.chuckNorrisJoke);
    // });
    this.chuckNorrisJoke$ = this.jokeService.getChuckNorrisJoke();

  }

}
