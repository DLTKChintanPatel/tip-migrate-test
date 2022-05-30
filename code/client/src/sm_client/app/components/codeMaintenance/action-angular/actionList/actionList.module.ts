import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ActionListState } from './actionList.state';
import { ActionList } from './actionList.component';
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
        ActionListState
      ]
    }),
  ],
  declarations: [ActionList]
})
class ActionListModule { }

export { ActionListModule };