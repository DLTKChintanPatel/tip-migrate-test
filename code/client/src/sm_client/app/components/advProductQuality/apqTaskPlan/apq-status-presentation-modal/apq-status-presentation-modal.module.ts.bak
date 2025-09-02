import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { ApqStatusPresentationModalComponent } from './apq-status-presentation-modal.component';
import { ApqRiskStatusGanttChartModule } from './apq-risk-status-gantt-chart/apq-risk-status-gantt-chart.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// DxCheckBoxModule import from component removed - importing from devextreme-angular instead
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        ApqRiskStatusGanttChartModule,
        GridModule,
        DxCheckBoxModule,
        ApqStatusPresentationModalComponent
    ],
    exports: [
        ApqStatusPresentationModalComponent
    ],
})
export class ApqStatusPresentationModalModule {}
