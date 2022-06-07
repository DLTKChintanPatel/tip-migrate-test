import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { EndUsePartModel }  from './endUsePartModel.component';
import { endUsePartModelState } from './endUsePartModel.state';
import { EndUsePartModelQueryModule } from './endUsePartModelQuery/endUsePartModelQuery.module';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        endUsePartModelState
      ]
    }),
    EndUsePartModelQueryModule,
    // ActionListModule,
    // ActionFormViewModule
  ],
  declarations: [ EndUsePartModel ],
  entryComponents: []
})
class ActionModule { }

export { ActionModule };