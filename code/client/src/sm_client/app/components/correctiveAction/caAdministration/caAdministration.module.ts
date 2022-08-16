import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CaReportsModule } from "./caReports/caReports.module";
import { CaLetterModule } from "./caModuleSetup/caLetter/caLetter.module";
import { CaTypeModule } from "./caModuleSetup/caType/caType.module";


@NgModule({
    imports: [
        CommonModule,
        CaReportsModule,
        CaLetterModule,
        CaTypeModule
    ],
    declarations: [],
})

export class CaAdministrationModule {};