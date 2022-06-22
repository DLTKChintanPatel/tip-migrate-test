import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmJobTypeQueryModule } from './tmJobTypeQuery/tmJobTypeQuery.module';
import { TmJobTypeListModule } from './tmJobTypeList/tmJobTypeList.module';
import { TmJobTypeFormViewModule } from './tmJobTypeFormView/tmJobTypeFormView.module';
import { TmJobType }  from './tmJobType.component';
import { tmJobTypeState } from './tmJobType.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmJobTypeState
      ]
    }),
    TmJobTypeQueryModule,
    TmJobTypeListModule,
    TmJobTypeFormViewModule
  ],
  declarations: [ TmJobType ],
  entryComponents: []
})
class TmJobTypeModule { }

export { TmJobTypeModule };
