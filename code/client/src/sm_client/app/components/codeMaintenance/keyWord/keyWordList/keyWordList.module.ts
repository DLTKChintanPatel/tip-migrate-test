import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { keyWordListState } from './keyWordList.state';
import { KeyWordList } from './keyWordList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        keyWordListState
      ]
    }),
  ],
  declarations: [KeyWordList]
})
class KeyWordListModule { }

export { KeyWordListModule };
