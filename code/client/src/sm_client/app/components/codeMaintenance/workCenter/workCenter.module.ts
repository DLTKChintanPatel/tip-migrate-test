import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { workCenterState } from "./workCenter.state";
import { WorkCenter } from "./workCenter.component";
import { WorkCenterQueryModule } from "./workCenterQuery/workCenterQuery.module";
import { WorkCenterListModule } from "./workCenterList/workCenterList.module";
import { WorkCenterFormViewModule } from "./workCenterFormView/workCenterFormView.module";

@NgModule({
  imports: [
      CommonModule,
       UIRouterModule.forChild({
          states: [
            workCenterState
          ]
      }),
      WorkCenterQueryModule,
      WorkCenterListModule,
      WorkCenterFormViewModule,
  ],
  declarations: [ WorkCenter ],
  entryComponents: [],
})
class WorkCenterModule { }
 
export { WorkCenterModule };