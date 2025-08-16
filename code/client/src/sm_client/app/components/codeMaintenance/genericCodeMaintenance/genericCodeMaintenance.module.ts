import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";

import { GenericCodeMaintenanceComponent }  from './genericCodeMaintenance.component';

@NgModule({
  imports: [
    CommonModule],
  declarations: [ GenericCodeMaintenanceComponent ],
  exports: [ GenericCodeMaintenanceComponent ]
})
class GenericCodeMaintenanceModule { }

export { GenericCodeMaintenanceModule };