import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
import { TipDownloadFileModule } from '../../tipBasicComponents/tip-download-file/tip-download-file.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ AuditScheduleCalendarReport ],})
class AuditScheduleCalendarReportModule { }

export { AuditScheduleCalendarReportModule };