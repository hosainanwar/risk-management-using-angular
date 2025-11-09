import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface RiskData {
  id?: string;
  riskCategory: string;
  riskDescription: string;
  probability: string;
  impact: string;
  mitigationStrategy: string;
  createdAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class RiskManagementService {
  private storageKey = 'riskManagementData';

  constructor() { }

  saveRiskData(data: RiskData): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        const existingData = this.getAllRiskData();
        const newData = {
          ...data,
          id: 'risk-' + Date.now(),
          createdAt: new Date()
        };
        existingData.push(newData);
        localStorage.setItem(this.storageKey, JSON.stringify(existingData));
        observer.next({ success: true, data: newData });
        observer.complete();
      }, 500);
    });
  }

  getAllRiskData(): RiskData[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  clearAllData(): void {
    localStorage.removeItem(this.storageKey);
  }
}
