import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ManufacturerFindFormModule } from "../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { RiFaiQuery } from "./riFaiQuery.component";
import { riFaiQueryState } from "./riFaiQuery.state";

@NgModule({
    imports: [
      FormsModule,
      CommonModule,
      PartNumberFindFormModule,
      SupplierFindFormModule,
      ManufacturerFindFormModule,
      UIRouterModule.forChild({
          states: [
            riFaiQueryState
          ]
        }),
    ],
    declarations: [ RiFaiQuery ],
  })
  class RiFaiQueryModule { }
  
  export { RiFaiQueryModule };