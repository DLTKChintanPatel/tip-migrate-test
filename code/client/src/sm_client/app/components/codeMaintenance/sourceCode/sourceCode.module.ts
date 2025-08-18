import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { SourceCodeQueryModule } from './sourceCodeQuery/sourceCodeQuery.module';
import { SourceCodeListModule } from './sourceCodeList/sourceCodeList.module';
import { SourceCodeFormViewModule } from './sourceCodeFormView/sourceCodeFormView.module';
import { SourceCode }  from './sourceCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { sourceCodeState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        SourceCodeQueryModule,SourceCodeListModule,
    SourceCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SourceCode ],
  
})
class SourceCodeModule { }

export { SourceCodeModule };
