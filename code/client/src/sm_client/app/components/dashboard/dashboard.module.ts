import { DashboardComponent } from './dashboard.component'
import { UIRouterModule } from '@uirouter/angular';
import { TipTrimSpaceModule } from '../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { dashboardState } from './dashboard.state';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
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
import { DragDropModule } from '@angular/cdk/drag-drop';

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
        DragDropModule,
        UIRouterModule.forChild({
            states: [
                dashboardState
            ]
        }),
    ],
    declarations: [DashboardComponent]
})
class DashboardModule { }
export { DashboardModule };