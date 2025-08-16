import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceModule } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module';
import { GenericCodeMaintenanceHeaderButtonRowModule } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module';
import { GenericCodeMaintenanceTabsModule } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';
import { CommodityFindFormModule } from '../../../../common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { ContractFindFormModule } from '../../../../common/findFormAngular/contractFindForm/contractFindForm.module';
import { CustomerFindFormModule } from '../../../../common/findFormAngular/customerFindForm/customerFindForm.module';
import { DefectLocationFindFormModule } from '../../../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module';
import { DepartmentFindFormModule } from '../../../../common/findFormAngular/departmentFindForm/departmentFindForm.module';
import { FactoryFindFormModule } from '../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { LocationFindFormModule } from '../../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { LoginIdFindFormModule } from '../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { PartNumberFindFormModule } from '../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { PoNumberFindFormModule } from '../../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module';
import { ProgramFindFormModule } from '../../../../common/findFormAngular/programFindForm/programFindForm.module';
import { ProjectFindFormModule } from '../../../../common/findFormAngular/projectFindForm/projectFindForm.module';
import { ReceiverFindFormModule } from '../../../../common/findFormAngular/receiverFindForm/receiverFindForm.module';
import { SupplierFindFormModule } from '../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { WorkCenterFindFormModule } from '../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { WorkOrderFindFormModule } from '../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { TipDateFieldModule } from '../../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { NcReportsAging }  from './ncReportsAging.component';
import { ncReportsAgingState } from './ncReportsAging.state';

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
    WorkOrderFindFormModule,
    WorkCenterFindFormModule,
    DefectLocationFindFormModule,
    LoginIdFindFormModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ncReportsAgingState
      ]
    }),
  ],
  declarations: [ NcReportsAging ],
  
})
class NcReportsAgingModule { }

export { NcReportsAgingModule };
