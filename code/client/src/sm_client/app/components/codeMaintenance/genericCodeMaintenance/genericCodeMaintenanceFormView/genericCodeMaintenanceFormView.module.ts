import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceFormViewComponent } from "./genericCodeMaintenanceFormView.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule
  ],
  declarations: [GenericCodeMaintenanceFormViewComponent],
  exports: [GenericCodeMaintenanceFormViewComponent    ]
})
class GenericCodeMaintenanceFormViewModule { }

export { GenericCodeMaintenanceFormViewModule };
