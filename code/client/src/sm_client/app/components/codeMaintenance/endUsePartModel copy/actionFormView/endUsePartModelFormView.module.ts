import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ActionFormViewState } from './actionFormView.state';
import { ActionFormView } from './actionFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ActionFormViewState
      ]
    }),
  ],
  declarations: [ActionFormView]
})
class ActionFormViewModule { }

export { ActionFormViewModule };