import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import {OnboardingComponent} from "./onboarding/onboarding.component";
import {OnboardingRoutingModule} from "./OnBoardingModuleRouting";

@NgModule({
  declarations: [OnboardingComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    OnboardingRoutingModule
  ]
})
export class OnboardingModule {}
