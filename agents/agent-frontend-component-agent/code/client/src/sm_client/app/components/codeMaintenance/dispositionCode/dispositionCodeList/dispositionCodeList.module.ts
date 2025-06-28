import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dispositionCodeListState } from './dispositionCodeList.state';
import { DispositionCodeList } from './dispositionCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        dispositionCodeListState
      ]
    }),
  ],
  declarations: [DispositionCodeList]
})
class DispositionCodeListModule { }

export { DispositionCodeListModule };
