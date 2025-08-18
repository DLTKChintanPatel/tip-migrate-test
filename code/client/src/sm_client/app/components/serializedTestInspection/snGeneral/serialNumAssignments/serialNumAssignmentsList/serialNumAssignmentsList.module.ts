import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { SerialNumAssignmentsList }  from './serialNumAssignmentsList.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { SerialNumAssignmentsListState } from ...;
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    FormsModule,
	GridModule
  ],
  declarations: [ SerialNumAssignmentsList ],
  
})
class SerialNumAssignmentsListModule { }

export { SerialNumAssignmentsListModule };
