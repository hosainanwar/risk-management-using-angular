import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {RiskManagementService} from "../../services/RiskManagementService";

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.component.html',
  styleUrls: ['./onboarding.component.css']
})
export class OnboardingComponent implements OnInit {
  riskForm!: FormGroup;
  loading = false;
  successMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private riskService: RiskManagementService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.riskForm = this.formBuilder.group({
      riskCategory: ['', Validators.required],
      riskDescription: ['', [Validators.required, Validators.minLength(10)]],
      probability: ['', Validators.required],
      impact: ['', Validators.required],
      mitigationStrategy: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.riskForm.invalid) {
      Object.keys(this.riskForm.controls).forEach(key => {
        this.riskForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.successMessage = '';

    this.riskService.saveRiskData(this.riskForm.value).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = 'Risk data saved successfully!';
        this.riskForm.reset();

        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 1500);
      },
      error: (err) => {
        this.loading = false;
        console.error('Error saving risk data:', err);
      }
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.riskForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
