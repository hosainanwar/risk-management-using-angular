import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { LoginComp } from './components/login/LoginComp';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import {AuthApiService} from "./services/AuthApiService";
import {RiskManagementService} from "./services/RiskManagementService";
import {ReactiveFormsModule} from "@angular/forms";
import {AppRoutingModule} from "./app-routing.module";

@NgModule({
  declarations: [
    AppComponent,
    LoginComp,
    DashboardComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [
    AuthApiService,
    RiskManagementService,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
