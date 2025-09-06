import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DmParentDocumentModule } from "./dmParentDocument/dmParentDocument.module";
import { DmassociatedsuppliersModule } from "./dmAssociatedSuppliers/dmAssociatedSuppliers.module";
import { DmassociatedcustomersModule } from "./dmAssociatedCustomers/dmAssociatedCustomers.module";
import { DmassociatedpartnumbersModule } from "./dmAssociatedPartNumbers/dmAssociatedPartNumbers.module";
import { DmassociatedchilddocumentModule } from "./dmAssociatedChildDocument/dmAssociatedChildDocument.module";
import { DmSecondaryDocumentModule } from "./dmSecondaryDocument/dmSecondaryDocument.module";

@NgModule({
    imports: [
        DmParentDocumentModule,
        DmassociatedsuppliersModule,
        DmassociatedcustomersModule,
        DmassociatedpartnumbersModule,
        DmassociatedchilddocumentModule,
        DmSecondaryDocumentModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    children: []
  }
]),
    ],
})
export class DmEvaluationModule {}