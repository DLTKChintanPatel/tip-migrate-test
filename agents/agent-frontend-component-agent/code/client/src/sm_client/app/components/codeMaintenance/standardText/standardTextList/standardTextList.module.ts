import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { standardTextListState } from './standardTextList.state';
import { StandardTextList } from './standardTextList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        standardTextListState
      ]
    }),
  ],
  declarations: [StandardTextList]
})
class StandardTextListModule { }

export { StandardTextListModule };
