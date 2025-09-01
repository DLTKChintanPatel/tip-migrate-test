import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GlobalProductParametersCommentModule } from "./globalProductParametersComment/globalProductParametersComment.module";
import { GlobalProductParametersHistoryModule } from "./globalProductParametersHistory/globalProductParametersHistory.module";
import { GlobalProductParametersCompanySetupModule } from "./globalProductParametersCompanySetup/globalProductParametersCompanySetup.module";
import { GlobalProductParametersPasswordRequirementsModule } from "./globalProductParametersPasswordRequirements/globalProductParametersPasswordRequirements.module";
import { GlobalProductParametersDmViewerListModule } from "./globalProductParametersDmViewerList/globalProductParametersDmViewerList.module";
@NgModule({
    imports: [
    CommonModule,
    FormsModule,
    GlobalProductParametersCommentModule,
    GlobalProductParametersHistoryModule,
    GlobalProductParametersCompanySetupModule,
    GlobalProductParametersPasswordRequirementsModule,
    GlobalProductParametersDmViewerListModule,
    // MIGRATION: Angular Router will be configured separately
    RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./globalProductParameters.component').then(m => m.GlobalProductParametersCommentModule)
  }
]),
    GlobalProductParametersComponent
],
})
class GlobalProductParametersModule { }

export { GlobalProductParametersModule };