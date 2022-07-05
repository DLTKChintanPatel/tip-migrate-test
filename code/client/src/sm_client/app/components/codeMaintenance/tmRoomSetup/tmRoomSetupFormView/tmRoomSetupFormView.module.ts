import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmRoomSetupFormViewState } from './tmRoomSetupFormView.state';
import { TmRoomSetupFormView } from './tmRoomSetupFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        tmRoomSetupFormViewState
      ]
    }),
  ],
  declarations: [TmRoomSetupFormView]
})
class TmRoomSetupFormViewModule { }

export { TmRoomSetupFormViewModule };
