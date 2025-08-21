import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// BrowserModule removed - using CommonModule instead
import { GenericCodeMaintenanceComponent  } from './genericCodeMaintenance.component';

@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [ GenericCodeMaintenanceComponent ],
  exports: [ GenericCodeMaintenanceComponent ]
})
export class GenericCodeMaintenanceModule { }