import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ActionQueryModule } from './actionQuery/actionQuery.module';
import { ActionListModule } from './actionList/actionList.module';
import { ActionFormViewModule } from './actionFormView/actionFormView.module';
import { Action }  from './action.component';
import { actionState } from './action.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        actionState
      ]
    }),
    ActionQueryModule,
    ActionListModule,
    ActionFormViewModule
  ],
  declarations: [ Action ],
  entryComponents: []
})
class ActionModule { }

export { ActionModule };