import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CaReportsModule } from "./caReports/caReports.module";
import { CaLetterModule } from "./caModuleSetup/caLetter/caLetter.module";


@NgModule({
    imports: [
        CommonModule,
        CaReportsModule,
        CaLetterModule,
    ],
    declarations: [],
})

export class CaAdministrationModule {};