import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { CauseCodeFindFormModule } from '../../../../common/findFormAngular/causeCodeFindForm/causeCodeFindForm.module';
import { CommodityFindFormModule } from '../../../../common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { ComplaintCodeFindFormModule } from '../../../../common/findFormAngular/complaintCodeFindForm/complaintCodeFindForm.module';
import { ContractFindFormModule } from '../../../../common/findFormAngular/contractFindForm/contractFindForm.module';
import { CustomerFindFormModule } from '../../../../common/findFormAngular/customerFindForm/customerFindForm.module';
import { DefectCodeFindFormModule } from '../../../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module';
import { DefectLocationFindFormModule } from '../../../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module';
import { DepartmentFindFormModule } from '../../../../common/findFormAngular/departmentFindForm/departmentFindForm.module';
import { DispositionCodeFindFormModule } from '../../../../common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module';
import { FactoryFindFormModule } from '../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { LocationFindFormModule } from '../../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { LoginIdFindFormModule } from '../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { OperationFindFormModule } from '../../../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { PartNumberFindFormModule } from '../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { PoNumberFindFormModule } from '../../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module';
import { ProcessFindFormModule } from '../../../../common/findFormAngular/processFindForm/processFindForm.module';
import { ProgramFindFormModule } from '../../../../common/findFormAngular/programFindForm/programFindForm.module';
import { ProjectFindFormModule } from '../../../../common/findFormAngular/projectFindForm/projectFindForm.module';
import { ReceiverFindFormModule } from '../../../../common/findFormAngular/receiverFindForm/receiverFindForm.module';
import { SupplierFindFormModule } from '../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { WorkCenterFindFormModule } from '../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { WorkOrderFindFormModule } from '../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { TipDateFieldModule } from '../../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { NcReportsPareto } from "./ncReportsPareto.component";
import { ncReportsParetoState } from "./ncReportsPareto.state";
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
  imports: [
    TipDateFieldModule,
    TipAttributeDirectivesModule,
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
    DefectCodeFindFormModule,
    DefectLocationFindFormModule,
    DispositionCodeFindFormModule,
    CauseCodeFindFormModule,
    LoginIdFindFormModule,
    ComplaintCodeFindFormModule,
    ProcessFindFormModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ncReportsParetoState
      ]
    }),
  ],
  declarations: [ NcReportsPareto ],
  
})
class NcReportsParetoModule { }

export { NcReportsParetoModule };
