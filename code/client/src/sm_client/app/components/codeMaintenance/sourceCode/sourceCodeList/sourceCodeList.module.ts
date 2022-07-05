import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { sourceCodeListState } from './sourceCodeList.state';
import { SourceCodeList } from './sourceCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        sourceCodeListState
      ]
    }),
  ],
  declarations: [SourceCodeList]
})
class SourceCodeListModule { }

export { SourceCodeListModule };
