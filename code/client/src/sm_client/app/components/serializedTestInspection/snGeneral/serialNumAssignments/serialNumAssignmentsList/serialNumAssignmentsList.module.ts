import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { SerialNumAssignmentsList }  from './serialNumAssignmentsList.component';
import { SerialNumAssignmentsListState } from './serialNumAssignmentsList.state';
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        SerialNumAssignmentsListState
      ]
    }),
    FormsModule,
	GridModule
  ],
  declarations: [ SerialNumAssignmentsList ],
  entryComponents: []
})
class SerialNumAssignmentsListModule { }

export { SerialNumAssignmentsListModule };
