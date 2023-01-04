import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { changeDispositionListState } from './changeDispositionList.state';
import { ChangeDispositionList } from './changeDispositionList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        changeDispositionListState
      ]
    }),
  ],
  declarations: [ChangeDispositionList]
})
class ChangeDispositionListModule { }

export { ChangeDispositionListModule };
