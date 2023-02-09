import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CharManagementQueryModule } from './charManagementQuery/charManagementQuery.module';
import { CharManagementListModule } from './charManagementList/charManagementList.module';
import { CharManagementFormViewModule } from './charManagementFormView/charManagementFormView.module';
import { CharManagement }  from './charManagement.component';
import { charManagementState } from './charManagement.state';
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        charManagementState
      ]
    }),
    CharManagementQueryModule,
    CharManagementListModule,
    CharManagementFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CharManagement ],
  entryComponents: []
})
class CharManagementModule { }

export { CharManagementModule };
