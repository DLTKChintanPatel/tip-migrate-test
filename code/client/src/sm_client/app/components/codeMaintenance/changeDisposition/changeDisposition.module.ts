import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { ChangeDispositionQueryModule } from './changeDispositionQuery/changeDispositionQuery.module';
import { ChangeDispositionListModule } from './changeDispositionList/changeDispositionList.module';
import { ChangeDispositionFormViewModule } from './changeDispositionFormView/changeDispositionFormView.module';
import { ChangeDisposition }  from './changeDisposition.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { changeDispositionState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    ChangeDispositionQueryModule,
    ChangeDispositionListModule,
    ChangeDispositionFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ChangeDisposition ],
  
})
class ChangeDispositionModule { }

export { ChangeDispositionModule };
