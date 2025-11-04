import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AnomalyService } from '../../services/anomaly.service';
import { AiModelService } from '../../services/ai-model.service';
import { AnomalyDetectionRequest, AiModel } from '../../models/anomaly.model';

@Component({
  selector: 'app-anomaly-detection',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatChipsModule,
    MatTooltipModule
  ],
  templateUrl: './anomaly-detection.component.html',
  styleUrl: './anomaly-detection.component.scss'
})
export class AnomalyDetectionComponent implements OnInit {
  detectionForm!: FormGroup;
  isAnalyzing = false;
  availableModels: { [key: string]: AiModel } = {};
  selectedModel = 'anthropic';

  eventTypes = [
    'Network Connection',
    'Process Execution',
    'File Access',
    'Registry Modification',
    'DNS Query',
    'HTTP Request',
    'Authentication',
    'System Call',
    'Other'
  ];

  constructor(
    private formBuilder: FormBuilder,
    private anomalyService: AnomalyService,
    private aiModelService: AiModelService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.detectionForm = this.formBuilder.group({
      eventId: ['', [Validators.required, Validators.minLength(1)]],
      timestamp: ['', [Validators.required]],
      eventType: ['', [Validators.required]],
      sourceIp: ['', [Validators.required, Validators.pattern(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/)]],
      destinationIp: ['', [Validators.pattern(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/)]],
      destinationPort: ['', [Validators.min(1), Validators.max(65535)]],
      processName: [''],
      rawData: ['']
    });

    // Set default timestamp to current time
    const now = new Date();
    const timestamp = now.toISOString().slice(0, 16); // Format for datetime-local input
    this.detectionForm.patchValue({ timestamp });

    // Subscribe to global model selection
    this.aiModelService.selectedModel$.subscribe(model => {
      this.selectedModel = model;
    });

    this.aiModelService.availableModels$.subscribe(models => {
      this.availableModels = models;
    });

    // Load available AI models from API
    this.loadAvailableModels();
  }

  loadAvailableModels(): void {
    this.anomalyService.getAvailableModels().subscribe({
      next: (models) => {
        this.aiModelService.setAvailableModels(models);
      },
      error: (error) => {
        console.error('Failed to load available models:', error);
        // Default models are already set in the service
      }
    });
  }

  onSubmit(): void {
    if (this.detectionForm.valid) {
      this.isAnalyzing = true;
      
      const formValue = this.detectionForm.value;
      const request: AnomalyDetectionRequest = {
        eventId: formValue.eventId,
        timestamp: new Date(formValue.timestamp),
        eventType: formValue.eventType,
        sourceIp: formValue.sourceIp,
        destinationIp: formValue.destinationIp || undefined,
        destinationPort: formValue.destinationPort ? parseInt(formValue.destinationPort) : undefined,
        processName: formValue.processName || undefined,
        rawData: formValue.rawData || undefined
      };

      this.anomalyService.detectAnomalyWithModel(request, this.selectedModel).subscribe({
        next: (response) => {
          this.isAnalyzing = false;
          this.snackBar.open(`Event analyzed successfully with ${this.availableModels[this.selectedModel]?.name}!`, 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          
          // Navigate to the event details page
          this.router.navigate(['/anomalies', response.id]);
        },
        error: (error) => {
          this.isAnalyzing = false;
          const errorMessage = error.error?.message || 'Analysis failed. Please try again.';
          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  compareModels(): void {
    if (this.detectionForm.valid) {
      this.isAnalyzing = true;
      
      const formValue = this.detectionForm.value;
      const request: AnomalyDetectionRequest = {
        eventId: formValue.eventId + '_comparison',
        timestamp: new Date(formValue.timestamp),
        eventType: formValue.eventType,
        sourceIp: formValue.sourceIp,
        destinationIp: formValue.destinationIp || undefined,
        destinationPort: formValue.destinationPort ? parseInt(formValue.destinationPort) : undefined,
        processName: formValue.processName || undefined,
        rawData: formValue.rawData || undefined
      };

      this.anomalyService.compareModels(request).subscribe({
        next: (response) => {
          this.isAnalyzing = false;
          this.snackBar.open('Model comparison completed!', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          
          // Navigate to the event details page
          this.router.navigate(['/anomalies', response.id]);
        },
        error: (error) => {
          this.isAnalyzing = false;
          const errorMessage = error.error?.message || 'Model comparison failed. Please try again.';
          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  selectModel(modelKey: string): void {
    this.aiModelService.setSelectedModel(modelKey);
  }

  getModelKeys(): string[] {
    return Object.keys(this.availableModels);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.detectionForm.controls).forEach(key => {
      const control = this.detectionForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.detectionForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${this.getFieldLabel(fieldName)} is required`;
    }
    if (control?.hasError('pattern')) {
      return `Please enter a valid ${this.getFieldLabel(fieldName).toLowerCase()}`;
    }
    if (control?.hasError('min')) {
      return `${this.getFieldLabel(fieldName)} must be greater than 0`;
    }
    if (control?.hasError('max')) {
      return `${this.getFieldLabel(fieldName)} must be less than 65536`;
    }
    if (control?.hasError('minlength')) {
      return `${this.getFieldLabel(fieldName)} is too short`;
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      eventId: 'Event ID',
      timestamp: 'Timestamp',
      eventType: 'Event Type',
      sourceIp: 'Source IP',
      destinationIp: 'Destination IP',
      destinationPort: 'Destination Port',
      processName: 'Process Name',
      rawData: 'Raw Data'
    };
    return labels[fieldName] || fieldName;
  }

  loadSampleData(): void {
    const sampleData = {
      eventId: 'EVT-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      timestamp: new Date().toISOString().slice(0, 16),
      eventType: 'Network Connection',
      sourceIp: '192.168.1.100',
      destinationIp: '203.0.113.42',
      destinationPort: '443',
      processName: 'chrome.exe',
      rawData: 'TCP connection established from 192.168.1.100:54321 to 203.0.113.42:443'
    };

    this.detectionForm.patchValue(sampleData);
    
    this.snackBar.open('Sample data loaded', 'Close', {
      duration: 2000,
      panelClass: ['info-snackbar']
    });
  }
}
