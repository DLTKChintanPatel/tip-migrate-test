// MIGRATION: Replacing UI-Router with Angular Router
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxChartModule, DxCircularGaugeModule } from 'devextreme-angular';
import { FormsModule } from '@angular/forms';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { ChartWizardModule } from './chartWizard/chartWizard.module';
import { DataManagerModule } from './dataManager/dataManager.module';
import { SfeDashboardModule } from '../sfeDashboard/sfeDashboard.module';
// MIGRATION: TipUiSortableModule import removed - component-based import is incorrect

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        TipAttributeDirectivesModule,
        DxChartModule,
        DxCircularGaugeModule,
        LoginIdFindFormModule,
        DataManagerModule,
        ChartWizardModule,
        SfeDashboardModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dashboard.component').then(m => m.ChartWizardModule)
  }
]),
        DashboardComponent
    ],
})
export class DashboardModule { }