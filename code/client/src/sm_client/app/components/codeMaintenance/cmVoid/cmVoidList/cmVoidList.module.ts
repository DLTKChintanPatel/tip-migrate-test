import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { cmVoidListState } from './cmVoidList.state';
import { CmVoidList } from './cmVoidList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        cmVoidListState
      ]
    }),
  ],
  declarations: [CmVoidList]
})
class CmVoidListModule { }

export { CmVoidListModule };
