import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { planningTypeFormViewState } from './planningTypeFormView.state';
import {PlanningTypeFormView } from './planningTypeFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        planningTypeFormViewState
      ]
    }),
  ],
  declarations: [PlanningTypeFormView]
})
class PlanningTypeFormViewModule { }

export { PlanningTypeFormViewModule };