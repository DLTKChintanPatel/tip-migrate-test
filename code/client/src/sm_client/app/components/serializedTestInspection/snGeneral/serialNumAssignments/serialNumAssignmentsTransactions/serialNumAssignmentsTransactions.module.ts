import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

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

// MIGRATION: SerialNumAssignmentsTransactions component is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FormsModule,
        GridModule
        // MIGRATION: SerialNumAssignmentsTransactions is now standalone and loaded via routes
        // SerialNumAssignmentsTransactions removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class SerialNumAssignmentsTransactionsModule { }

export { SerialNumAssignmentsTransactionsModule };
