import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { CharManagementQueryModule } from './charManagementQuery/charManagementQuery.module';
import { CharManagementListModule } from './charManagementList/charManagementList.module';
import { CharManagementFormViewModule } from './charManagementFormView/charManagementFormView.module';
import { CharManagement }  from './charManagement.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { OperationFindFormModule } from "../common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartNumberFindFormModule } from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { CustomerFindFormModule } from "../common/findFormAngular/customerFindForm/customerFindForm.module";
import { ProcessFindFormModule } from "../common/findFormAngular/processFindForm/processFindForm.module";
import { PoNumberFindFormModule } from "../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { SupplierFindFormModule } from "../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ManufacturerFindFormModule } from '../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        OperationFindFormModule,
        PartNumberFindFormModule,
        CustomerFindFormModule,
        ProcessFindFormModule,
        PoNumberFindFormModule,
        SupplierFindFormModule,
        ManufacturerFindFormModule,
        CharManagementQueryModule,
        CharManagementListModule,
        CharManagementFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        CharManagement
    ],
})
class CharManagementModule { }

export { CharManagementModule };
