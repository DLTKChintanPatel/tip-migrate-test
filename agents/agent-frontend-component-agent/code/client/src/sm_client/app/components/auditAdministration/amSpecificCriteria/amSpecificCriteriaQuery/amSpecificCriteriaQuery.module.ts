import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { amSpecificCriteriaQueryState } from './amSpecificCriteriaQuery.state';
import { AmSpecificCriteriaQuery } from './amSpecificCriteriaQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from "devextreme-angular";
import { GenericCodeMaintenanceQueryModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { AuditTypeFindFormModule } from "../../../common/findFormAngular/auditTypeFindForm/auditTypeFindForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ProcessFindFormModule } from "../../../common/findFormAngular/processFindForm/processFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    AuditTypeFindFormModule,
    LocationFindFormModule,
    SupplierFindFormModule,
    PartNumberFindFormModule,
    ProcessFindFormModule,
    UIRouterModule.forChild({
      states: [
        amSpecificCriteriaQueryState
      ]
    }),
  ],
  declarations: [AmSpecificCriteriaQuery]
})
class AmSpecificCriteriaQueryModule { }

export { AmSpecificCriteriaQueryModule };
