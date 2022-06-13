import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmJobTypeQueryModule } from './tmJobTypeQueryMigration/tmJobTypeQuery.module';
import { TmJobTypeListModule } from './tmJobTypeListMigration/tmJobTypeList.module';
import { TmJobTypeFormViewModule } from './tmJobTypeFormViewMigration/tmJobTypeFormView.module';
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
