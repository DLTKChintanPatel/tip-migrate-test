import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ChangeDispositionQueryModule } from './changeDispositionQuery/changeDispositionQuery.module';
import { ChangeDispositionListModule } from './changeDispositionList/changeDispositionList.module';
import { ChangeDispositionFormViewModule } from './changeDispositionFormView/changeDispositionFormView.module';
import { ChangeDisposition }  from './changeDisposition.component';
import { changeDispositionState } from './changeDisposition.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        changeDispositionState
      ]
    }),
    ChangeDispositionQueryModule,
    ChangeDispositionListModule,
    ChangeDispositionFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ChangeDisposition ],
  entryComponents: []
})
class ChangeDispositionModule { }

export { ChangeDispositionModule };
