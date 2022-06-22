import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "./genericCodeMaintenanceHeaderButtonRow.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule
  ],
  declarations: [GenericCodeMaintenanceHeaderButtonRowComponent],
  exports: [GenericCodeMaintenanceHeaderButtonRowComponent]
})
class GenericCodeMaintenanceHeaderButtonRowModule { }

export { GenericCodeMaintenanceHeaderButtonRowModule };
