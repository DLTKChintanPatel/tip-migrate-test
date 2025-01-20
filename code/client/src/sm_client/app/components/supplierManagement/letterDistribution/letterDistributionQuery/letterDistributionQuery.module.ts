import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { UIRouterModule } from "@uirouter/angular";
import { LetterDistributionQueryComponent } from "./letterDistributionQuery.component";
import { letterDistributionQueryState } from "./letterDistributionQuery.state";
import { GenericCodeMaintenanceQueryModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    UIRouterModule.forChild({
      states: [
        letterDistributionQueryState
      ]
    }),
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    SupplierFindFormModule,
    DxCheckBoxModule,
  ],
  declarations: [ LetterDistributionQueryComponent ]
})
class LetterdistributionQueryModule { }

export { LetterdistributionQueryModule };
