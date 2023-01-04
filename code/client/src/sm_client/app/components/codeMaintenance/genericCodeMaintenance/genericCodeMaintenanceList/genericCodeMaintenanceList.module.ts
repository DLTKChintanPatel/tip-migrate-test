import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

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