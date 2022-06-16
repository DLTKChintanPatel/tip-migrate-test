import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceComponent }  from './genericCodeMaintenance.component';

@NgModule({
  imports: [
    CommonModule,
    BrowserModule,
    UIRouterModule
  ],
  declarations: [ GenericCodeMaintenanceComponent ],
  exports: [ GenericCodeMaintenanceComponent ]
})
class GenericCodeMaintenanceModule { }

export { GenericCodeMaintenanceModule };