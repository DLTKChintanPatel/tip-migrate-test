import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmCategoryListState } from './dmCategoryList.state';
import { DmCategoryList } from './dmCategoryList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        dmCategoryListState
      ]
    }),
  ],
  declarations: [DmCategoryList]
})
class DmCategoryListModule { }

export { DmCategoryListModule };
