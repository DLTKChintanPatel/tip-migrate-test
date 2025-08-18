import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { caHumanFactoryCategoryListState } from ...;
import { CaHumanFactoryCategoryList } from './caHumanFactoryCategoryList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [CaHumanFactoryCategoryList]
})
class CaHumanFactoryCategoryListModule { }

export { CaHumanFactoryCategoryListModule };
