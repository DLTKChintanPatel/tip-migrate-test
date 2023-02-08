import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { angularPartGroupFormViewState } from './angularPartGroupFormView.state';
import { AngularPartGroupFormView } from './angularPartGroupFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        angularPartGroupFormViewState
      ]
    }),
  ],
  declarations: [AngularPartGroupFormView]
})
class AngularPartGroupFormViewModule { }

export { AngularPartGroupFormViewModule };
