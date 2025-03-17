import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommodityFindFormModule } from "../../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { ContractFindFormModule } from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { ModelNumberFindFormModule } from "../../../common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module";
import { PartCriticalityFindFormModule } from "../../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PoNumberFindFormModule } from "../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProductGroupFindFormModule } from "../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { FmeTrackingReport }  from './fmeTrackingReport.component';
import { fmeTrackingReportState } from './fmeTrackingReport.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    PartNumberFindFormModule,
    CommodityFindFormModule,
    PoNumberFindFormModule,
    SupplierFindFormModule,
    CustomerFindFormModule,
    ContractFindFormModule,
    ProjectFindFormModule,
    ProgramFindFormModule,
    ModelNumberFindFormModule,
    PartCriticalityFindFormModule,
    ProductGroupFindFormModule,
    ReassigneeFindFormModule,
    UIRouterModule.forChild({
      states: [
        fmeTrackingReportState
      ]
    })
  ],
  declarations: [ FmeTrackingReport ],
  
})
class FmeTrackingReportModule { }

export { FmeTrackingReportModule };
