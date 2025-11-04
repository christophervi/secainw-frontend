import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { AiModelService } from '../../services/ai-model.service';
import { AnomalyService } from '../../services/anomaly.service';
import { User } from '../../models/user.model';
import { AiModel } from '../../models/anomaly.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatBadgeModule,
    MatDividerModule,
    MatSnackBarModule
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  selectedModel = 'anthropic';
  availableModels: { [key: string]: AiModel } = {};
  
  private userSubscription!: Subscription;
  private modelSubscription!: Subscription;
  private availableModelsSubscription!: Subscription;

  constructor(
    private authService: AuthService,
    private aiModelService: AiModelService,
    private anomalyService: AnomalyService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.currentUser$.subscribe(
      user => {
        this.currentUser = user;
        if (user && this.hasAnyRole(['ADMIN', 'ANALYST'])) {
          this.loadAvailableModels();
        }
      }
    );

    this.modelSubscription = this.aiModelService.selectedModel$.subscribe(
      model => this.selectedModel = model
    );

    this.availableModelsSubscription = this.aiModelService.availableModels$.subscribe(
      models => this.availableModels = models
    );
  }

  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
    if (this.modelSubscription) {
      this.modelSubscription.unsubscribe();
    }
    if (this.availableModelsSubscription) {
      this.availableModelsSubscription.unsubscribe();
    }
  }

  loadAvailableModels(): void {
    this.anomalyService.getAvailableModels().subscribe({
      next: (models) => {
        this.aiModelService.setAvailableModels(models);
      },
      error: (error) => {
        console.warn('Failed to load available models from API, using defaults:', error);
        // Default models are already set in the service
      }
    });
  }

  selectModel(modelKey: string): void {
    if (this.aiModelService.isValidModel(modelKey)) {
      this.aiModelService.setSelectedModel(modelKey);
      const modelName = this.availableModels[modelKey]?.name || modelKey;
      this.snackBar.open(`Switched to ${modelName}`, 'Close', {
        duration: 2000,
        panelClass: ['info-snackbar']
      });
    }
  }

  getSelectedModelName(): string {
    return this.availableModels[this.selectedModel]?.name || 'AI Model';
  }

  getModelKeys(): string[] {
    return Object.keys(this.availableModels);
  }

  getModelInfo(modelKey: string): AiModel | undefined {
    return this.availableModels[modelKey];
  }

  isSelectedModel(modelKey: string): boolean {
    return this.selectedModel === modelKey;
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        sessionStorage.removeItem('authToken');
        this.router.navigate(['/login']);
      },
      error: () => {
        this.authService.signOut();
        this.router.navigate(['/login']);
      }
    });
  }

  getUserInitials(): string {
    if (this.currentUser) {
      const firstInitial = this.currentUser.firstName?.charAt(0) || '';
      const lastInitial = this.currentUser.lastName?.charAt(0) || '';
      return (firstInitial + lastInitial).toUpperCase();
    }
    return '';
  }

  getUserFullName(): string {
    if (this.currentUser) {
      return `${this.currentUser.firstName} ${this.currentUser.lastName}`;
    }
    return '';
  }

  hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }

  hasAnyRole(roles: string[]): boolean {
    return this.authService.hasAnyRole(roles);
  }
}
