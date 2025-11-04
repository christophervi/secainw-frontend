import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { AiModel } from '../models/anomaly.model';

@Injectable({
  providedIn: 'root'
})
export class AiModelService {
  private selectedModelSubject = new BehaviorSubject<string>('anthropic');
  private availableModelsSubject = new BehaviorSubject<{ [key: string]: AiModel }>({});

  public selectedModel$ = this.selectedModelSubject.asObservable();
  public availableModels$ = this.availableModelsSubject.asObservable();

  constructor() {
    // Load saved model preference from localStorage
    const savedModel = localStorage.getItem('selectedAiModel');
    if (savedModel) {
      this.selectedModelSubject.next(savedModel);
    }

    // Set default models
    this.setDefaultModels();
  }

  private setDefaultModels(): void {
    const defaultModels = {
      anthropic: {
        name: 'Claude Opus 4.1',
        provider: 'Anthropic',
        description: 'Advanced reasoning and analysis capabilities with superior performance on complex tasks'
      },
      openai: {
        name: 'GPT-5 (High)',
        provider: 'OpenAI',
        description: 'Latest OpenAI model with enhanced capabilities and improved reasoning'
      },
      deepseek: {
        name: 'DeepSeek-R1 (Reasoner)',
        provider: 'DeepSeek',
        description: 'Specialized reasoning model optimized for analytical tasks'
      }
    };
    this.availableModelsSubject.next(defaultModels);
  }

  setSelectedModel(modelKey: string): void {
    this.selectedModelSubject.next(modelKey);
    localStorage.setItem('selectedAiModel', modelKey);
  }

  getSelectedModel(): string {
    return this.selectedModelSubject.value;
  }

  setAvailableModels(models: { [key: string]: AiModel }): void {
    this.availableModelsSubject.next(models);
  }

  getAvailableModels(): { [key: string]: AiModel } {
    return this.availableModelsSubject.value;
  }

  getModelInfo(modelKey: string): AiModel | undefined {
    const models = this.availableModelsSubject.value;
    return models[modelKey];
  }

  getModelKeys(): string[] {
    return Object.keys(this.availableModelsSubject.value);
  }

  isValidModel(modelKey: string): boolean {
    return modelKey in this.availableModelsSubject.value;
  }
}
