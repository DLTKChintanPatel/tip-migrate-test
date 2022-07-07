import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { capabilityCodeFormViewState } from './capabilityCodeFormView.state';
import { CapabilityCodeFormView } from './capabilityCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        capabilityCodeFormViewState
      ]
    }),
  ],
  declarations: [CapabilityCodeFormView]
})
class CapabilityCodeFormViewModule { }

export { CapabilityCodeFormViewModule };
