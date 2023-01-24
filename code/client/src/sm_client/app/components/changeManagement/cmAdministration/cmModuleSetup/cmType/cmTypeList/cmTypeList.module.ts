import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { CmTypeListComponent } from "./cmTypeList.component";
import { cmTypeListState } from "./cmTypeList.state";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        cmTypeListState
      ]
    }),
  ],
  declarations: [ CmTypeListComponent ],
})
class CmTypeListModule { }

export { CmTypeListModule };
