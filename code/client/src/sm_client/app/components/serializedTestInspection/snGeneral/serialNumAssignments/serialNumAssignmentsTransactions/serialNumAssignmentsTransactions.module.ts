import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { SerialNumAssignmentsTransactions }  from './serialNumAssignmentsTransactions.component';
import { SerialNumAssignmentsTransactionsState } from './serialNumAssignmentsTransactions.state';
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        SerialNumAssignmentsTransactionsState
      ]
    }),
    FormsModule,
	GridModule
  ],
  declarations: [ SerialNumAssignmentsTransactions ],
  entryComponents: []
})
class SerialNumAssignmentsTransactionsModule { }

export { SerialNumAssignmentsTransactionsModule };
