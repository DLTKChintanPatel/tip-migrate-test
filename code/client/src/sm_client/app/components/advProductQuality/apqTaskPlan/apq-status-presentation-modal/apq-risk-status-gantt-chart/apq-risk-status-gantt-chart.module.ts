import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipGanttModule } from 'src/sm_client/app/components/tipBasicComponents/tip-gantt/tip-gantt.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { ApqRiskStatusGanttChartComponent  } from './apq-risk-status-gantt-chart.component';

@NgModule({
    imports: [
        CommonModule,
        TipGanttModule,
        TipDateFieldModule,
        ApqRiskStatusGanttChartComponent
    ],
    exports: [
        ApqRiskStatusGanttChartComponent
    ],
})
export class ApqRiskStatusGanttChartModule {}
