import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SerialNumAssignmentsTransactions }  from './serialNumAssignmentsTransactions.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        FormsModule,
        GridModule,
        SerialNumAssignmentsTransactions
    ],
})
class SerialNumAssignmentsTransactionsModule { }

export { SerialNumAssignmentsTransactionsModule };
