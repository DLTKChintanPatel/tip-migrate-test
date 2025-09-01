import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DmParentDocumentModule } from "./dmParentDocument/dmParentDocument.module";
import { DmAssociatedSuppliersModule } from "./dmAssociatedSuppliers/dmAssociatedSuppliers.module";
import { DmAssociatedCustomersModule } from "./dmAssociatedCustomers/dmAssociatedCustomers.module";
import { DmAssociatedPartNumbersModule } from "./dmAssociatedPartNumbers/dmAssociatedPartNumbers.module";
import { DmAssociatedChildDocumentModule } from "./dmAssociatedChildDocument/dmAssociatedChildDocument.module";
import { DmSecondaryDocumentModule } from "./dmSecondaryDocument/dmSecondaryDocument.module";

@NgModule({
    imports: [
        DmParentDocumentModule,
        DmAssociatedSuppliersModule,
        DmAssociatedCustomersModule,
        DmAssociatedPartNumbersModule,
        DmAssociatedChildDocumentModule,
        DmSecondaryDocumentModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmEvaluation.component').then(m => m.DmParentDocumentModule),
    children: []
  }
]),
        DmEvaluationComponent
    ],
})
export class DmEvaluationModule {}