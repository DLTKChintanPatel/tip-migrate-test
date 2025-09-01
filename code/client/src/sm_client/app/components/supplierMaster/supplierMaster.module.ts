import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { SmCurrentRatingModule } from "./smCurrentRating/smCurrentRating.module";
import { SmAssociatedDocumentsModule } from "./smAssociatedDocuments/smAssociatedDocuments.module";
import { SmAssociatedSubtiersModule } from "./smAssociatedSubtiers/smAssociatedSubtiers.module";
import { SmCommodityModule } from "./smCommodity/smCommodity.module";
import { SmGeneralModule } from "./smGeneral/smGeneral.module";
import { SmPartCertificationModule } from "./smPartCertification/smPartCertification.module";
import { SmPartStatusModule } from "./smPartStatus/smPartStatus.module";
import { SmProcessCapabilityModule } from "./smProcessCapability/smProcessCapability.module";
import { SmQualitativeAnalysisModule } from "./smQualitativeAnalysis/smQualitativeAnalysis.module";
import { SmReportSetupModule } from "./smReportSetup/smReportSetup.module";
import { SmStatusUpdateModule } from "./smStatusUpdate/smStatusUpdate.module";
import { SmSurveyResultsModule } from "./smSurveyResults/smSurveyResults.module";
import { SmSupplierRecoveryModule } from "./smSupplierRecovery/smSupplierRecovery.module";
import { SupplierMasterComponent } from "./supplierMaster.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SupplierQueryModule } from "./supplierQuery/supplierQuery.module";
import { SmRatingHistoryModule } from "./smRatingHistory/smRatingHistory.module";
import { SupplierMasterAuditTrailModule } from "./supplierMasterAuditTrail/SupplierMasterAuditTrail.module";
// TipNavigationBarModule import removed - invalid reference

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipDownloadFileModule,
        TipAuditTrailModule,
        DataSegmentFindFormModule,
        ReassigneeFindFormModule,
        DxHtmlEditorModule,
        SupplierQueryModule,
        SmGeneralModule,
        SmStatusUpdateModule,
        SmAddressModule,
        SmReportSetupModule,
        SmSurveyResultsModule,
        SmCurrentRatingModule,
        SmPartStatusModule,
        SmPartCertificationModule,
        SmCommodityModule,
        SmProcessCapabilityModule,
        SmSupplierRecoveryModule,
        SmQualitativeAnalysisModule,
        SmAssociatedDocumentsModule,
        SmAssociatedSubtiersModule,
        SmRatingHistoryModule,
        SupplierMasterAuditTrailModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./smAddressModule').then(m => m.SmCurrentRatingModule)
  }
]),
        SupplierMasterComponent
    ],
})

export class SupplierMasterModule {};
