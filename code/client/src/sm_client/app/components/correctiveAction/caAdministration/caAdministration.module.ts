import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CaReportsModule } from "./caReports/caReports.module";
import { CaletterModule } from "./caModuleSetup/caLetter/caLetter.module";
import { CaTypeModule } from './caModuleSetup/caType/caType.module';

@NgModule({
    imports: [
        CommonModule,
        CaReportsModule,
        CaletterModule,
        CaTypeModule
    ],
    declarations: [],
})

export class CaAdministrationModule {};