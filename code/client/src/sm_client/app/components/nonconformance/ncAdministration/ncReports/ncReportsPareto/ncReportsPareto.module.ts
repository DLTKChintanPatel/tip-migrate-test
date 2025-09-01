import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';
import { CauseCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/causeCodeFindForm/causeCodeFindForm.module";
import { CommodityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { ComplaintCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/complaintCodeFindForm/complaintCodeFindForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { DefectCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";
import { DefectLocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module";
import { DepartmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { DispositionCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { ReceiverFindFormModule } from "src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./ncReportsPareto').then(m => m., )
  }
]),
        NcReportsPareto
    ],
})
class NcReportsParetoModule { }

export { NcReportsParetoModule };
