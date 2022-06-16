import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryComponent } from "./genericCodeMaintenanceQuery.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule
  ],
  declarations: [GenericCodeMaintenanceQueryComponent],
  exports: [GenericCodeMaintenanceQueryComponent    ]
})
class GenericCodeMaintenanceQueryModule { }

export { GenericCodeMaintenanceQueryModule };
