import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { DayOfWeekModule } from './ncAdministration/ncGeneral/dayOfWeek/dayOfWeek.module';

@NgModule({
    imports: [
        CommonModule,
        DayOfWeekModule,
    ],
    declarations: [],
})

export class NonconformanceModule {};