import { DashboardComponent } from './dashboard.component'
import { UIRouterModule } from '@uirouter/angular';
import { dashboardState } from './dashboard.state';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { GridModule } from '../tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from '../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxChartModule, DxCircularGaugeModule } from 'devextreme-angular';

@NgModule({
    imports: [ 
        CommonModule,
        GridModule,
        TipAttributeDirectivesModule,
        DxChartModule,
        DxCircularGaugeModule,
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