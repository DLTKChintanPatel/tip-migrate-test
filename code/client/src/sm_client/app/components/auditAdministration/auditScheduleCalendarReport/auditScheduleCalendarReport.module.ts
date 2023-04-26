import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { auditScheduleCalendarReportState } from './auditScheduleCalendarReport.state';
import { AuditScheduleCalendarReport } from "./auditScheduleCalendarReport.component";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { FormsModule } from "@angular/forms";

import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProcessFindFormModule } from "../../common/findFormAngular/processFindForm/processFindForm.module";
import { ProgramFindFormModule } from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipDateFieldModule,
        SupplierFindFormModule,
        LocationFindFormModule,
        ProjectFindFormModule,
        FactoryFindFormModule,
        PartNumberFindFormModule,
        ProcessFindFormModule,
        ProgramFindFormModule,
        ReassigneeFindFormModule,
        TipDownloadFileModule,
        UIRouterModule.forChild({
            states: [
                auditScheduleCalendarReportState
            ]
        }),
    ],
    declarations: [ AuditScheduleCalendarReport ]
})

export class AuditScheduleCalendarReportModule {};