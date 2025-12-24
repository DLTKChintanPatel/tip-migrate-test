import { NgModule } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent  } from './genericCodeMaintenanceQueryButtonRow.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceQueryButtonRowComponent
    ],
    exports: [GenericCodeMaintenanceQueryButtonRowComponent]
})
class GenericCodeMaintenanceQueryButtonRowModule { }

export { GenericCodeMaintenanceQueryButtonRowModule };
