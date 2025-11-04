import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  AnomalyEvent, 
  AnomalyDetectionRequest, 
  FeedbackRequest, 
  AnalystFeedback, 
  AnomalyStatistics,
  AiModel
} from '../models/anomaly.model';

@Injectable({
  providedIn: 'root'
})
export class AnomalyService {
  private apiUrl = 'http://localhost:8080/api/anomaly';

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) { }

  detectAnomaly(request: AnomalyDetectionRequest): Observable<AnomalyEvent> {
    return this.http.post<AnomalyEvent>(`${this.apiUrl}/detect`, request, this.httpOptions);
  }

  detectAnomalyWithModel(request: AnomalyDetectionRequest, model: string): Observable<AnomalyEvent> {
    return this.http.post<AnomalyEvent>(`${this.apiUrl}/detect/${model}`, request, this.httpOptions);
  }

  compareModels(request: AnomalyDetectionRequest): Observable<AnomalyEvent> {
    return this.http.post<AnomalyEvent>(`${this.apiUrl}/detect/compare`, request, this.httpOptions);
  }

  getAvailableModels(): Observable<{ [key: string]: AiModel }> {
    return this.http.get<{ [key: string]: AiModel }>(`${this.apiUrl}/models`);
  }

  getAnomalyEvents(page: number = 0, size: number = 20): Observable<any> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<any>(`${this.apiUrl}/events`, { params });
  }

  getAnomalyEvent(id: number): Observable<AnomalyEvent> {
    return this.http.get<AnomalyEvent>(`${this.apiUrl}/events/${id}`);
  }

  submitFeedback(eventId: number, feedback: FeedbackRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/events/${eventId}/feedback`, feedback, this.httpOptions);
  }

  getFeedback(eventId: number): Observable<AnalystFeedback[]> {
    return this.http.get<AnalystFeedback[]>(`${this.apiUrl}/events/${eventId}/feedback`);
  }

  getStatistics(): Observable<AnomalyStatistics> {
    return this.http.get<AnomalyStatistics>(`${this.apiUrl}/stats`);
  }
}
