import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from "@uirouter/angular";

import { GenericCodeMaintenanceListComponent } from './genericCodeMaintenanceList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule
  ],
  declarations: [GenericCodeMaintenanceListComponent],
  exports: [GenericCodeMaintenanceListComponent]
})
class GenericCodeMaintenanceListModule { }

export { GenericCodeMaintenanceListModule };