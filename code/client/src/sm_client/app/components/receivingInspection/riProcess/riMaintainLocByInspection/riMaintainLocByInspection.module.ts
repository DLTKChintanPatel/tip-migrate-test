import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { RiMaintainLocByInspectionQueryModule } from './riMaintainLocByInspectionQuery/riMaintainLocByInspectionQuery.module';
import { RiMaintainLocByInspectionListModule } from './riMaintainLocByInspectionList/riMaintainLocByInspectionList.module';
import { RiMaintainLocByInspectionFormViewModule } from './riMaintainLocByInspectionFormView/riMaintainLocByInspectionFormView.module';
import { RiMaintainLocByInspection }  from './riMaintainLocByInspection.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { riMaintainLocByInspectionState } from ...;
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RiMaintainLocByInspectionQueryModule,
    RiMaintainLocByInspectionListModule,
    RiMaintainLocByInspectionFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiMaintainLocByInspection ],
  
})
class RiMaintainLocByInspectionModule { }

export { RiMaintainLocByInspectionModule };
