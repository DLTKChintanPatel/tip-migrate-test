import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { GenericCodeMaintenanceComponent }  from './genericCodeMaintenance.component';

@NgModule({
  imports: [
    CommonModule,
    BrowserModule
  ],
  declarations: [ GenericCodeMaintenanceComponent ],
  exports: [ GenericCodeMaintenanceComponent ]
})
class GenericCodeMaintenanceModule { }

export { GenericCodeMaintenanceModule };