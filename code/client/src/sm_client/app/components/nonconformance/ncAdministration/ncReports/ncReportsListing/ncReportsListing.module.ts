import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { CommodityFindFormModule } from '../../../../common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { ContractFindFormModule } from '../../../../common/findFormAngular/contractFindForm/contractFindForm.module';
import { CustomerFindFormModule } from '../../../../common/findFormAngular/customerFindForm/customerFindForm.module';
import { DepartmentFindFormModule } from '../../../../common/findFormAngular/departmentFindForm/departmentFindForm.module';
import { FactoryFindFormModule } from '../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { LocationFindFormModule } from '../../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { LoginIdFindFormModule } from '../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { OperationFindFormModule } from '../../../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { PartNumberFindFormModule } from '../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { PoNumberFindFormModule } from '../../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module';
import { ProgramFindFormModule } from '../../../../common/findFormAngular/programFindForm/programFindForm.module';
import { ProjectFindFormModule } from '../../../../common/findFormAngular/projectFindForm/projectFindForm.module';
import { ReceiverFindFormModule } from '../../../../common/findFormAngular/receiverFindForm/receiverFindForm.module';
import { SupplierFindFormModule } from '../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { WorkCenterFindFormModule } from '../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { WorkOrderFindFormModule } from '../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { TipDateFieldModule } from '../../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipDownloadFileModule } from '../../../../tipBasicComponents/tip-download-file/tip-download-file.module';
import { NcReportsListing }  from './ncReportsListing.component';
import { ncReportsListingState } from './ncReportsListing.state';

@NgModule({
  imports: [
    TipDateFieldModule,
    FormsModule,
		TipTrimSpaceModule,
    LocationFindFormModule,
    PartNumberFindFormModule,
    ProgramFindFormModule,
    FactoryFindFormModule,
    ProjectFindFormModule,
    ContractFindFormModule,
    CommodityFindFormModule,
    ReceiverFindFormModule,
    DepartmentFindFormModule,
    PoNumberFindFormModule,
    SupplierFindFormModule,
    CustomerFindFormModule,
    OperationFindFormModule,
    WorkOrderFindFormModule,
    WorkCenterFindFormModule,
    LoginIdFindFormModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ncReportsListingState
      ]
    }),
  ],
  declarations: [ NcReportsListing ],
  
})
class NcReportsListingModule { }

export { NcReportsListingModule };
