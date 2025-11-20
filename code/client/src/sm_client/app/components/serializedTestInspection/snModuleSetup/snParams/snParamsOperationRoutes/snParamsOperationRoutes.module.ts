import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { OperationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module';

// MIGRATION: SnParamsOperationRoutes is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        OperationFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
])
        // MIGRATION: SnParamsOperationRoutes is now standalone and loaded via routes
        // SnParamsOperationRoutes removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
export class SnparamsoperationroutesModule {}