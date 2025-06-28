import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { PlanningApprovalListState } from './planningApprovalTypeList.state';
import { PlanningApprovalTypeListComponent } from './planningApprovalTypeList.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        PlanningApprovalListState
      ]
    }),
  ],
  declarations: [PlanningApprovalTypeListComponent]
})
class PlanningApprovalTypeListModule { }

export { PlanningApprovalTypeListModule };
