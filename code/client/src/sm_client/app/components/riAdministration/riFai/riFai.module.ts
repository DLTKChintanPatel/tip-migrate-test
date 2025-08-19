import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { RiFai } from "./riFai.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { riFaiState } from ...;
import { RiFaiInspectModule } from "./riFaiInspect/riFaiInspect.module";
import { RiFaiListModule } from "./riFaiList/riFaiList.module";
import { RiFaiQueryModule } from "./riFaiQuery/riFaiQuery.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";


@NgModule({
    imports: [
      FormsModule,
		TipTrimSpaceModule,
      CommonModule,
      PartNumberFindFormModule,
      SupplierFindFormModule,
      TipInfoDrilldownModule,
      TipAuditTrailModule,
      RiFaiQueryModule,
      RiFaiListModule,
      RiFaiInspectModule,
      TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RiFai ],
  })
  class RiFaiModule { }
  
