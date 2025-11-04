import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface NetflowEvent {
  id: number;
  time: number;
  duration: number;
  srcDevice: string;
  dstDevice: string;
  protocol: number;
  srcPort: string;
  dstPort: string;
  srcPackets: number;
  dstPackets: number;
  srcBytes: number;
  dstBytes: number;
  verdict: 'NORMAL' | 'SUSPICIOUS' | 'ANOMALOUS';
  severityScore: number;
  confidenceScore: number;
  explanation: string;
  createdAt: string;
}

export interface WindowsLogEvent {
  id: number;
  userName: string;
  eventId: number;
  logHost: string;
  logonId: string;
  domainName: string;
  parentProcessName: string;
  parentProcessId: string;
  processName: string;
  time: number;
  processId: string;
  logonTypeDescription: string;
  source: string;
  authenticationPackage: string;
  logonType: number;
  verdict: 'NORMAL' | 'SUSPICIOUS' | 'ANOMALOUS';
  severityScore: number;
  confidenceScore: number;
  explanation: string;
  createdAt: string;
}

export interface ImportStatus {
  processedCount: number;
  totalCount: number;
  isProcessing: boolean;
  progress: number;
}

export interface LanlStatistics {
  netflow: {
    totalEvents: number;
    topSourceDevices: any[];
    topDestinationPorts: any[];
  };
  windowsLogs: {
    totalEvents: number;
    topEventIds: any[];
    topLogHosts: any[];
    topProcessNames: any[];
  };
}

export interface AvailableFiles {
  netflow: string[];
  windowsLogs: string[];
}

@Injectable({
  providedIn: 'root'
})
export class LanlDataService {
  private apiUrl = `${environment.apiUrl}/lanl`;

  constructor(private http: HttpClient) { }

  // Import operations
  importNetflowData(filename: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/import/netflow/${filename}`, {});
  }

  importWindowsLogData(filename: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/import/windows-logs/${filename}`, {});
  }

  getImportStatus(): Observable<ImportStatus> {
    return this.http.get<ImportStatus>(`${this.apiUrl}/import/status`);
  }

  // Data retrieval
  getNetflowEvents(page: number = 0, size: number = 20): Observable<any> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    return this.http.get(`${this.apiUrl}/netflow`, { params });
  }

  getWindowsLogEvents(page: number = 0, size: number = 20): Observable<any> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    return this.http.get(`${this.apiUrl}/windows-logs`, { params });
  }

  getNetflowEvent(id: number): Observable<NetflowEvent> {
    return this.http.get<NetflowEvent>(`${this.apiUrl}/netflow/${id}`);
  }

  getWindowsLogEvent(id: number): Observable<WindowsLogEvent> {
    return this.http.get<WindowsLogEvent>(`${this.apiUrl}/windows-logs/${id}`);
  }

  // Statistics and metadata
  getStatistics(): Observable<LanlStatistics> {
    return this.http.get<LanlStatistics>(`${this.apiUrl}/statistics`);
  }

  getAvailableFiles(): Observable<AvailableFiles> {
    return this.http.get<AvailableFiles>(`${this.apiUrl}/available-files`);
  }

  // Utility methods
  getVerdictColor(verdict: string): string {
    switch (verdict) {
      case 'ANOMALOUS': return 'warn';
      case 'SUSPICIOUS': return 'accent';
      case 'NORMAL': return 'primary';
      default: return '';
    }
  }

  getSeverityColor(score: number): string {
    if (score >= 8) return 'warn';
    if (score >= 5) return 'accent';
    return 'primary';
  }

  formatTimestamp(timestamp: number): string {
    return new Date(timestamp * 1000).toLocaleString();
  }

  getProtocolName(protocol: number): string {
    switch (protocol) {
      case 6: return 'TCP';
      case 17: return 'UDP';
      case 1: return 'ICMP';
      default: return `Protocol ${protocol}`;
    }
  }

  getEventDescription(eventId: number): string {
    switch (eventId) {
      case 4624: return 'Successful logon';
      case 4625: return 'Failed logon';
      case 4634: return 'Logoff';
      case 4647: return 'User initiated logoff';
      case 4648: return 'Logon using explicit credentials';
      case 4672: return 'Special privileges assigned';
      case 4688: return 'Process creation';
      case 4689: return 'Process termination';
      case 4697: return 'Service installed';
      case 4698: return 'Scheduled task created';
      case 4699: return 'Scheduled task deleted';
      case 4700: return 'Scheduled task enabled';
      case 4701: return 'Scheduled task disabled';
      case 4702: return 'Scheduled task updated';
      default: return `Event ID ${eventId}`;
    }
  }
}
