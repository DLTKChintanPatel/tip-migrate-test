import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { mdTaskCodeListState } from ...;
import { MdTaskCodeList } from './mdTaskCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { DxRadioGroupModule } from "devextreme-angular";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    DxRadioGroupModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [MdTaskCodeList]
})
class MdTaskCodeListModule { }

export { MdTaskCodeListModule };
