import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { PlanningApprovalListState } from ...;
import { PlanningApprovalTypeListComponent } from './planningApprovalTypeList.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [PlanningApprovalTypeListComponent]
})
class PlanningApprovalTypeListModule { }

export { PlanningApprovalTypeListModule };
