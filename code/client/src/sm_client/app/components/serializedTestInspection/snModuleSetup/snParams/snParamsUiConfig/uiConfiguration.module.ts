import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { UiConfiguration } from "./uiConfiguration.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// import { UiConfigTcDetailModule } from './uiConfiguration.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
    // UiConfigTcDetailModule
    ],
  declarations: [ UiConfiguration ],})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class UiConfigurationModule { }

export { UiConfigurationModule };
