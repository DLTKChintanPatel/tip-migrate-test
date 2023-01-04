import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DispositionCodeQueryModule } from './dispositionCodeQuery/dispositionCodeQuery.module';
import { DispositionCodeListModule } from './dispositionCodeList/dispositionCodeList.module';
import { DispositionCodeFormViewModule } from './dispositionCodeFormView/dispositionCodeFormView.module';
import { DispositionCode }  from './dispositionCode.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { dispositionCodeState } from "./dispositionCode.state";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        dispositionCodeState
      ]
    }),
    DispositionCodeQueryModule,
    DispositionCodeListModule,
    DispositionCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DispositionCode ],
  entryComponents: []
})
class DispositionCodeModule { }

export { DispositionCodeModule };
