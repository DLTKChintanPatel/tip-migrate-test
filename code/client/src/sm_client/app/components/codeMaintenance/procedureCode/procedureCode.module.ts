import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProcedureCodeQueryModule } from './procedureCodeQuery/procedureCodeQuery.module';
import { ProcedureCodeListModule } from './procedureCodeList/procedureCodeList.module';
import { ProcedureCodeFormViewModule } from './procedureCodeFormView/procedureCodeFormView.module';
import { ProcedureCode }  from './procedureCode.component';
import { procedureCodeState } from './procedureCode.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        procedureCodeState
      ]
    }),
    ProcedureCodeQueryModule,
    ProcedureCodeListModule,
    ProcedureCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProcedureCode ],
  entryComponents: []
})
class ProcedureCodeModule { }

export { ProcedureCodeModule };
