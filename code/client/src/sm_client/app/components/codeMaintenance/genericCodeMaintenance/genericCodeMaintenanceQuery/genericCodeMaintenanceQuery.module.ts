import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryComponent  } from './genericCodeMaintenanceQuery.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule
    ],
  declarations: [GenericCodeMaintenanceQueryComponent],
  exports: [GenericCodeMaintenanceQueryComponent    ]
})
class GenericCodeMaintenanceQueryModule { }

export { GenericCodeMaintenanceQueryModule };
