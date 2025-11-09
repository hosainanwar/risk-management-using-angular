import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {AuthApiService} from "../../services/AuthApiService";
import {RiskData, RiskManagementService} from "../../services/RiskManagementService";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  riskData: RiskData[] = [];
  username: string = '';

  constructor(
    private authService: AuthApiService,
    private riskService: RiskManagementService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.username = this.authService.currentUserValue?.username || 'User';
    this.loadRiskData();
  }

  loadRiskData(): void {
    this.riskData = this.riskService.getAllRiskData();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goToOnboarding(): void {
    this.router.navigate(['/onboarding']);
  }
}
