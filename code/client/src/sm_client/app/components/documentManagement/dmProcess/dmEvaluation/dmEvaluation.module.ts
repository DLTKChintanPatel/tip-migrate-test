import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmEvaluationState } from "./dmEvaluation.state";
import { DmEvaluationComponent } from "./dmEvaluation.component";
import { DmParentDocumentModule } from "./dmParentDocument/dmParentDocument.module";
import { DmAssociatedSuppliersModule } from "./dmAssociatedSuppliers/dmAssociatedSuppliers.module";
import { DmAssociatedCustomersModule } from "./dmAssociatedCustomers/dmAssociatedCustomers.module";
import { DmAssociatedPartNumbersModule } from "./dmAssociatedPartNumbers/dmAssociatedPartNumbers.module";


@NgModule({
  imports: [
    DmParentDocumentModule,
    DmAssociatedSuppliersModule,
    DmAssociatedCustomersModule,
    DmAssociatedPartNumbersModule,
    UIRouterModule.forChild({
        states: [
            dmEvaluationState
        ]
      }),
  ],
  declarations: [ DmEvaluationComponent ]
})
class DmEvaluationModule { }

export { DmEvaluationModule };