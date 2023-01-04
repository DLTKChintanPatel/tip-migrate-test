import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { SourceCodeQueryModule } from './sourceCodeQuery/sourceCodeQuery.module';
import { SourceCodeListModule } from './sourceCodeList/sourceCodeList.module';
import { SourceCodeFormViewModule } from './sourceCodeFormView/sourceCodeFormView.module';
import { SourceCode }  from './sourceCode.component';
import { sourceCodeState } from './sourceCode.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        sourceCodeState
      ]
    }),
    SourceCodeQueryModule,
    SourceCodeListModule,
    SourceCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SourceCode ],
  entryComponents: []
})
class SourceCodeModule { }

export { SourceCodeModule };
