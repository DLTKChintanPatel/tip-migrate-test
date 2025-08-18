import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { workCenterState } from ...;
import { WorkCenter } from "./workCenter.component";
import { WorkCenterQueryModule } from "./workCenterQuery/workCenterQuery.module";
import { WorkCenterListModule } from "./workCenterList/workCenterList.module";
import { WorkCenterFormViewModule } from "./workCenterFormView/workCenterFormView.module";

@NgModule({
  imports: [
      CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule      WorkCenterQueryModule,
      WorkCenterListModule,
      WorkCenterFormViewModule
    ],
  declarations: [ WorkCenter ],
  
})
class WorkCenterModule { }
 
export { WorkCenterModule };