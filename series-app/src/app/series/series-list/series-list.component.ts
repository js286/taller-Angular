import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeriesService } from '../series.service';
import { Serie } from '../serie';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-series-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.component.css']
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  averageSeasons = 0;
  selectedSerie?: Serie; 

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.loadSeries();
  }

  loadSeries(): void {
    this.seriesService.getSeries().subscribe({
      next: (data) => {
        this.series = data;
        this.averageSeasons = this.calculateAverage(this.series);
      },
      error: (err) => {
        console.error('Error loading series', err);
      }
    });
  }

  private calculateAverage(series: Serie[]): number {
    if (!series || series.length === 0) return 0;
    const total = series.reduce((sum, s) => sum + (s.seasons ?? 0), 0);
    return Math.round(total / series.length);
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }
}
