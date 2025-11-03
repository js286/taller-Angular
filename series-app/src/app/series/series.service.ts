import { Injectable } from '@angular/core';
import { Serie } from './serie';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {

  getSeries(): Observable<Serie[]> {
    const series = [
      new Serie(
        1,
        'Breaking Bad',
        'AMC',
        5,
        'Set and filmed in Albuquerque, New Mexico, the series tells the story of Walter White...',
        'https://www.amc.com/shows/breaking-bad',
        'assets/img/breaking_bad.jpg'
      ),
      new Serie(
        2,
        'Orange Is the New Black',
        'Netflix',
        6,
        'The series begins revolving around Piper Chapman...',
        'https://www.netflix.com/co/title/70242311',
        'assets/img/orange_is_the_new_black.jpg'
      ),
      new Serie(
        3,
        'Game of Thrones',
        'HBO',
        7,
        'American fantasy drama based on the novels by George R. R. Martin.',
        'https://www.hbo.com/game-of-thrones',
        'assets/img/game_of_thrones.jpeg'
      ),
      new Serie(
        4,
        'The Big Bang Theory',
        'CBS',
        12,
        'Leonard and Sheldon are brilliant physicists...',
        'https://www.cbs.com/shows/big_bang_theory/about/',
        'assets/img/big_bang_theory.jpg'
      ),
      new Serie(
        5,
        'Sherlock',
        'BBC',
        4,
        'Sherlock depicts consulting detective Sherlock Holmes solving various mysteries in modern-day London.',
        'https://www.bbc.co.uk/programmes/b018ttws',
        'assets/img/sherlock.jpg'
      ),
      new Serie(
        6,
        'A Very English Scandal',
        'BBC',
        2,
        'A Very English Scandal is a fact-based British television comedy-drama.',
        'https://www.bbc.co.uk/programmes/p065smy4',
        'assets/img/very_english_scandal.jpg'
      )
    ];

    return of(series);
  }
}

