import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ManufacturerFindFormModule } from "../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { RiFaiQuery } from "./riFaiQuery.component";
import { riFaiQueryState } from "./riFaiQuery.state";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
      FormsModule,
		TipTrimSpaceModule,
      CommonModule,
      PartNumberFindFormModule,
      SupplierFindFormModule,
      ManufacturerFindFormModule,
      DxCheckBoxModule,
      TipAttributeDirectivesModule,
      TipDateFieldModule,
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