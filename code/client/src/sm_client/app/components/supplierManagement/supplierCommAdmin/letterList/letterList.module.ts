import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { letterListState } from './letterList.state';
import { LetterList } from './letterList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        letterListState
      ]
    }),
  ],
  declarations: [LetterList]
})
class LetterListModule { }

export { LetterListModule };
