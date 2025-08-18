import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { SerialNumAssignmentsTransactions }  from './serialNumAssignmentsTransactions.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { SerialNumAssignmentsTransactionsState } from ...;
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    FormsModule,
	GridModule
  ],
  declarations: [ SerialNumAssignmentsTransactions ],
  
})
class SerialNumAssignmentsTransactionsModule { }

export { SerialNumAssignmentsTransactionsModule };
