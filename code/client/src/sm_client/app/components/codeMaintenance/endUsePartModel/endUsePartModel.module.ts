import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { EndUsePartModel }  from './endUsePartModel.component';
import { endUsePartModelState } from './endUsePartModel.state';
import { EndUsePartModelQueryModule } from './endUsePartModelQuery/endUsePartModelQuery.module';
import { EndUsePartModelListModule } from './endUsePartModelList/endUsePartModelList.module';
import { EndUsePartModelFormViewModule } from './endUsePartModelFormView/endUsePartModelFormView.module';
import { EndUsePartModelLoginIdRelationModule } from './endUsePartModelLoginIdRelation/endUsePartModelLoginIdRelation.module';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        endUsePartModelState
      ]
    }),
    EndUsePartModelQueryModule,
    EndUsePartModelListModule,
    EndUsePartModelFormViewModule,
    EndUsePartModelLoginIdRelationModule
  ],
  declarations: [ EndUsePartModel ],
  entryComponents: []
})
class EndUsePartModelModule { }

export { EndUsePartModelModule };