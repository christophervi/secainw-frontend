import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AnomalyService } from '../../services/anomaly.service';
import { AnomalyEvent } from '../../models/anomaly.model';
import { FeedbackFormComponent } from '../feedback-form/feedback-form.component';

@Component({
  selector: 'app-anomaly-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatPaginatorModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  templateUrl: './anomaly-list.component.html',
  styleUrl: './anomaly-list.component.scss'
})
export class AnomalyListComponent implements OnInit {
  anomalyEvents: AnomalyEvent[] = [];
  isLoading = true;
  displayedColumns: string[] = ['timestamp', 'eventId', 'eventType', 'sourceIp', 'verdict', 'severity', 'actions'];
  
  // Pagination
  totalElements = 0;
  pageSize = 20;
  pageIndex = 0;
  pageSizeOptions = [10, 20, 50, 100];

  // Filters
  filterVerdict = '';
  filterEventType = '';
  searchTerm = '';

  verdictOptions = [
    { value: '', label: 'All Verdicts' },
    { value: 'ANOMALOUS', label: 'Anomalous' },
    { value: 'SUSPICIOUS', label: 'Suspicious' },
    { value: 'NORMAL', label: 'Normal' }
  ];

  constructor(
    private anomalyService: AnomalyService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadAnomalyEvents();
  }

  loadAnomalyEvents(): void {
    this.isLoading = true;
    this.anomalyService.getAnomalyEvents(this.pageIndex, this.pageSize).subscribe({
      next: (response) => {
        this.anomalyEvents = response.content || [];
        this.totalElements = response.totalElements || 0;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading anomaly events:', error);
        this.snackBar.open('Error loading anomaly events', 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        this.isLoading = false;
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadAnomalyEvents();
  }

  applyFilters(): void {
    // Reset to first page when applying filters
    this.pageIndex = 0;
    this.loadAnomalyEvents();
  }

  clearFilters(): void {
    this.filterVerdict = '';
    this.filterEventType = '';
    this.searchTerm = '';
    this.pageIndex = 0;
    this.loadAnomalyEvents();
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

  openFeedbackDialog(event: AnomalyEvent): void {
    const dialogRef = this.dialog.open(FeedbackFormComponent, {
      width: '600px',
      data: { eventId: event.id, eventIdentifier: event.eventId }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Placeholder
      }
    });
  }

  generateReport(eventId: number): void {
    this.snackBar.open('Generating report...', 'Close', {
      duration: 2000,
      panelClass: ['info-snackbar']
    });
    
    if (!eventId) return;
    
    fetch(`http://localhost:8080/api/reports/generate/${eventId}`, {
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
      // placeholder
    });
  }
}
