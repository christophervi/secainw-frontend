import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AnomalyService } from '../../services/anomaly.service';
import { AnomalyEvent, AnalystFeedback } from '../../models/anomaly.model';

@Component({
  selector: 'app-anomaly-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatTabsModule,
    MatExpansionModule,
    MatDividerModule,
    MatTooltipModule
  ],
  templateUrl: './anomaly-detail.component.html',
  styleUrl: './anomaly-detail.component.scss'
})
export class AnomalyDetailComponent implements OnInit {
  event: AnomalyEvent | null = null;
  feedback: AnalystFeedback[] = [];
  isLoading = true;
  isGeneratingReport = false;
  eventId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private anomalyService: AnomalyService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.eventId = +params['id'];
      if (this.eventId) {
        this.loadEventDetails();
        this.loadFeedback();
      } else {
        this.router.navigate(['/anomalies']);
      }
    });
  }

  loadEventDetails(): void {
    this.isLoading = true;
    this.anomalyService.getAnomalyEvent(this.eventId).subscribe({
      next: (event) => {
        this.event = event;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading event details:', error);
        this.isLoading = false;
        this.snackBar.open('Failed to load event details', 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        this.router.navigate(['/anomalies']);
      }
    });
  }

  loadFeedback(): void {
    this.anomalyService.getFeedback(this.eventId).subscribe({
      next: (feedback) => {
        this.feedback = feedback;
      },
      error: (error) => {
        console.error('Error loading feedback:', error);
      }
    });
  }

  generateReport(): void {
    this.snackBar.open('Generating report...', 'Close', {
      duration: 2000,
      panelClass: ['info-snackbar']
    });
    
    if (!this.event) return;
    
    this.isGeneratingReport = true;

    fetch(`http://localhost:8080/api/reports/generate/${this.eventId}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${sessionStorage.getItem('authToken')}`
      }
    })
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      throw new Error('Report generation failed');
    })
    .then(data => {
      if (data && data.reportUrl) {
        window.open(data.reportUrl, '_blank');
        
        this.snackBar.open('Report generated successfully!', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      } else {
        throw new Error('Report URL not found in the server response.');
      }
    })
    .catch(error => {
      console.error('Error generating report:', error);
      this.snackBar.open('Failed to generate report', 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
    })
    .finally(() => {
      this.isGeneratingReport = false;
    });
  }

  getVerdictColor(verdict: string): string {
    switch (verdict?.toUpperCase()) {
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

  getSeverityColor(severity: number): string {
    if (severity >= 8) return 'severity-critical';
    if (severity >= 6) return 'severity-high';
    if (severity >= 4) return 'severity-medium';
    if (severity >= 2) return 'severity-low';
    return 'severity-info';
  }

  formatTimestamp(timestamp: Date): string {
    return new Date(timestamp).toLocaleString();
  }

  goBack(): void {
    this.router.navigate(['/anomalies']);
  }

  viewInDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  analyzeAgain(): void {
    if (this.event) {
      this.router.navigate(['/detect'], {
        queryParams: {
          eventId: this.event.eventId,
          eventType: this.event.eventType,
          sourceIp: this.event.sourceIp,
          destinationIp: this.event.destinationIp,
          destinationPort: this.event.destinationPort,
          processName: this.event.processName
        }
      });
    }
  }

  // AI Model Performance methods
  getAverageAccuracyRating(): number {
    if (this.feedback.length === 0) return 0;
    const sum = this.feedback.reduce((acc, fb) => acc + fb.accuracyRating, 0);
    return sum / this.feedback.length;
  }

  getAverageExplanationRating(): number {
    if (this.feedback.length === 0) return 0;
    const sum = this.feedback.reduce((acc, fb) => acc + fb.explanationQualityRating, 0);
    return sum / this.feedback.length;
  }

  getDetectionAccuracy(): number {
    if (this.feedback.length === 0) return 0;
    const correctDetections = this.feedback.filter(fb => fb.isCorrectDetection).length;
    return Math.round((correctDetections / this.feedback.length) * 100);
  }

  getAccuracyClass(): string {
    const accuracy = this.getDetectionAccuracy();
    if (accuracy >= 80) return 'accuracy-high';
    if (accuracy >= 60) return 'accuracy-medium';
    return 'accuracy-low';
  }

  getStarArray(rating: number): boolean[] {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= Math.round(rating));
    }
    return stars;
  }
}
