import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { workCenterListState } from './workCenterList.state';
import { WorkCenterList } from './workCenterList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
 
@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        workCenterListState
      ]
    }),
  ],
  declarations: [WorkCenterList]
})
class WorkCenterListModule { }
 
export { WorkCenterListModule };