import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { programToProjectRelationListState } from './programToProjectRelationList.state';
import { ProgramToProjectRelationList } from './programToProjectRelationList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        programToProjectRelationListState
      ]
    }),
  ],
  declarations: [ProgramToProjectRelationList]
})
class ProgramToProjectRelationListModule { }

export { ProgramToProjectRelationListModule };
