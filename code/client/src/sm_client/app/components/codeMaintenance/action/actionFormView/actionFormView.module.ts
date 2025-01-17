import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { actionFormViewState } from './actionFormView.state';
import { ActionFormView } from './actionFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DxCheckBoxModule,
    UIRouterModule.forChild({
      states: [
        actionFormViewState
      ]
    }),
  ],
  declarations: [ActionFormView]
})
class ActionFormViewModule { }

export { ActionFormViewModule };
