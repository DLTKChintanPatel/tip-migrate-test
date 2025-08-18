import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { TmJobTypeQueryModule } from './tmJobTypeQuery/tmJobTypeQuery.module';
import { TmJobTypeListModule } from './tmJobTypeList/tmJobTypeList.module';
import { TmJobTypeFormViewModule } from './tmJobTypeFormView/tmJobTypeFormView.module';
import { TmJobType }  from './tmJobType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tmJobTypeState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmJobTypeQueryModule,
    TmJobTypeListModule,
    TmJobTypeFormViewModule
  ],
  declarations: [ TmJobType ],
  
})
class TmJobTypeModule { }

export { TmJobTypeModule };
