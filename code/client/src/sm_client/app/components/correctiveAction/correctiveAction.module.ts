import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CaAdministrationModule } from "./caAdministration/caAdministration.module";
import { CaProcessReportTypeModule } from "./caAdministration/caModuleSetup/caProcessReportType/caProcessReportType.module";


@NgModule({
    imports: [
        CommonModule,
        CaAdministrationModule,
        CaProcessReportTypeModule,
    ],
    declarations: [],
})

export class CorrectiveActionModule {};