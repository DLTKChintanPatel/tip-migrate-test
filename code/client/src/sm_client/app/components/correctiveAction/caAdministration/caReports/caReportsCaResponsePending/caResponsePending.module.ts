import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommodityFindFormModule } from "../../../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { ContractFindFormModule } from "../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { DepartmentFindFormModule } from "../../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { FactoryFindFormModule } from "../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PoNumberFindFormModule } from "../../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProgramFindFormModule } from "../../../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { ReassigneeFindFormModule } from "../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { ReceiverFindFormModule } from "../../../../common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { SupplierFindFormModule } from "../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { CaResponsePending } from "./caResponsePending.component";
import { caResponsePendingState } from "./caResponsePending.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    LocationFindFormModule,
    PartNumberFindFormModule,
    ProgramFindFormModule,
    FactoryFindFormModule,
    ProjectFindFormModule,
    ContractFindFormModule,
    DepartmentFindFormModule,
    ReceiverFindFormModule,
    CommodityFindFormModule,
    PoNumberFindFormModule,
    SupplierFindFormModule,
    CustomerFindFormModule,
    WorkCenterFindFormModule,
    ReassigneeFindFormModule,
    UIRouterModule.forChild({
      states: [
        caResponsePendingState
      ]
    })
  ],
  declarations: [ CaResponsePending ],
  
})
class CaResponsePendingModule { }

export { CaResponsePendingModule };
