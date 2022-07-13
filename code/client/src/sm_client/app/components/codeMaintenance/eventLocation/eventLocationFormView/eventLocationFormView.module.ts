import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { eventLocationFormViewState } from './eventLocationFormView.state';
import { EventLocationFormView } from './eventLocationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        eventLocationFormViewState
      ]
    }),
  ],
  declarations: [EventLocationFormView]
})
class EventLocationFormViewModule { }

export { EventLocationFormViewModule };
