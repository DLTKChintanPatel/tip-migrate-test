import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { RiFai } from "./riFai.component";
import { riFaiState } from "./riFai.state";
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
      UIRouterModule.forChild({
          states: [
            riFaiState
          ]
        }),
    ],
    declarations: [ RiFai ],
  })
  class RiFaiModule { }
  
  export { RiFaiModule };