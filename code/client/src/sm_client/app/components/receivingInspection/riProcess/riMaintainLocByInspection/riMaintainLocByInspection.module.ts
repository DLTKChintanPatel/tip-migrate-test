import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RiMaintainLocByInspectionQueryModule } from './riMaintainLocByInspectionQuery/riMaintainLocByInspectionQuery.module';
import { RiMaintainLocByInspectionListModule } from './riMaintainLocByInspectionList/riMaintainLocByInspectionList.module';
import { RiMaintainLocByInspectionFormViewModule } from './riMaintainLocByInspectionFormView/riMaintainLocByInspectionFormView.module';
import { RiMaintainLocByInspection }  from './riMaintainLocByInspection.component';
import { riMaintainLocByInspectionState } from './riMaintainLocByInspection.state';
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riMaintainLocByInspectionState
      ]
    }),
    RiMaintainLocByInspectionQueryModule,
    RiMaintainLocByInspectionListModule,
    RiMaintainLocByInspectionFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiMaintainLocByInspection ],
  entryComponents: []
})
class RiMaintainLocByInspectionModule { }

export { RiMaintainLocByInspectionModule };
