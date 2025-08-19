// MIGRATION: Replacing UI-Router with Angular Routerimport { DashboardComponent } from './dashboard.component'
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: State files will be converted to Angular Router routes
// import { dashboardState } from ...;
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { GridModule } from '../tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from '../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxChartModule, DxCircularGaugeModule } from 'devextreme-angular';
import { FormsModule } from '@angular/forms';
import { LoginIdFindFormModule } from '../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { ChartWizardModule } from './chartWizard/chartWizard.module';
import { DataManagerModule } from './dataManager/dataManager.module';
import { BrowserModule } from '@angular/platform-browser';
import { SfeDashboardModule } from '../sfeDashboard/sfeDashboard.module';
import { TipUiSortableModule } from '../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module';
@NgModule({
    imports: [ 
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        BrowserModule,
        GridModule,
        TipAttributeDirectivesModule,
        DxChartModule,
        DxCircularGaugeModule,
        LoginIdFindFormModule,
        DataManagerModule,
        ChartWizardModule,
        SfeDashboardModule,
        TipUiSortableModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [DashboardComponent]
})
class DashboardModule { }
