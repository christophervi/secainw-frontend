import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatGridListModule } from '@angular/material/grid-list';
import { AnomalyService } from '../../services/anomaly.service';
import { AnomalyEvent, AnomalyStatistics } from '../../models/anomaly.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatChipsModule,
    MatGridListModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  statistics: AnomalyStatistics | null = null;
  recentEvents: AnomalyEvent[] = [];
  isLoadingStats = true;
  isLoadingEvents = true;
  displayedColumns: string[] = ['timestamp', 'eventType', 'sourceIp', 'verdict', 'severity', 'actions'];

  constructor(private anomalyService: AnomalyService) {}

  ngOnInit(): void {
    this.loadStatistics();
    this.loadRecentEvents();
  }

  loadStatistics(): void {
    this.isLoadingStats = true;
    this.anomalyService.getStatistics().subscribe({
      next: (stats) => {
        this.statistics = stats;
        this.isLoadingStats = false;
      },
      error: (error) => {
        console.error('Error loading statistics:', error);
        this.isLoadingStats = false;
      }
    });
  }

  loadRecentEvents(): void {
    this.isLoadingEvents = true;
    this.anomalyService.getAnomalyEvents(0, 10).subscribe({
      next: (response) => {
        this.recentEvents = response.content || [];
        this.isLoadingEvents = false;
      },
      error: (error) => {
        console.error('Error loading recent events:', error);
        this.isLoadingEvents = false;
      }
    });
  }

  getVerdictColor(verdict: string): string {
    switch (verdict) {
      case 'ANOMALOUS':
        return 'warn';
      case 'SUSPICIOUS':
        return 'accent';
      case 'NORMAL':
        return 'primary';
      default:
        return '';
    }
  }

  getSeverityColor(score: number): string {
    if (score >= 8) return '#f44336'; // Red
    if (score >= 6) return '#ff9800'; // Orange
    if (score >= 4) return '#ffc107'; // Amber
    return '#4caf50'; // Green
  }

  formatTimestamp(timestamp: Date): string {
    return new Date(timestamp).toLocaleString();
  }

  getAnomalyPercentage(): number {
    if (!this.statistics || this.statistics.totalEvents === 0) return 0;
    return Math.round((this.statistics.anomalousEvents / this.statistics.totalEvents) * 100);
  }

  getNormalPercentage(): number {
    if (!this.statistics || this.statistics.totalEvents === 0) return 0;
    return Math.round((this.statistics.normalEvents / this.statistics.totalEvents) * 100);
  }
}
