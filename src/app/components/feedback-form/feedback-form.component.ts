import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AnomalyService } from '../../services/anomaly.service';
import { FeedbackRequest } from '../../models/anomaly.model';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSliderModule,
    MatRadioModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './feedback-form.component.html',
  styleUrl: './feedback-form.component.scss'
})
export class FeedbackFormComponent {
  feedbackForm: FormGroup;
  isLoading = false;

  // MAT_DIALOG_DATA is used to pass the event ID into dialog
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<FeedbackFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { eventId: number; eventIdentifier: string },
    private anomalyService: AnomalyService,
    private snackBar: MatSnackBar
  ) {
    this.feedbackForm = this.fb.group({
      accuracyRating: [4, Validators.required],
      explanationQualityRating: [4, Validators.required],
      isCorrectDetection: [true, Validators.required],
      comments: ['']
    });
  }

  onSubmit(): void {
    if (this.feedbackForm.invalid) {
      return;
    }
    this.isLoading = true;
    const feedbackRequest: FeedbackRequest = this.feedbackForm.value;

    this.anomalyService.submitFeedback(this.data.eventId, feedbackRequest).subscribe({
      next: () => {
        this.isLoading = false;
        this.snackBar.open('Feedback submitted successfully!', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
        // Close the dialog and send back a 'true' signal
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.isLoading = false;
        this.snackBar.open('Failed to submit feedback. Please try again.', 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
        console.error(err);
      }
    });
  }
}
