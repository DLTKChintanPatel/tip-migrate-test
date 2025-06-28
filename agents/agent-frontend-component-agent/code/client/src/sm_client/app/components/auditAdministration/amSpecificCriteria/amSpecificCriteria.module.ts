import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { AmSpecificCriteriaQueryModule } from './amSpecificCriteriaQuery/amSpecificCriteriaQuery.module';
import { AmSpecificCriteriaListModule } from './amSpecificCriteriaList/amSpecificCriteriaList.module';
import { AmSpecificCriteriaFormViewModule } from './amSpecificCriteriaFormView/amSpecificCriteriaFormView.module';
import { AmSpecificCriteria }  from './amSpecificCriteria.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { amSpecificCriteriaState } from "./amSpecificCriteria.state";
import { FormsModule } from "@angular/forms";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { AuditTypeFindFormModule } from "../../common/findFormAngular/auditTypeFindForm/auditTypeFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ProcessFindFormModule } from "../../common/findFormAngular/processFindForm/processFindForm.module";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    UIRouterModule.forChild({
      states: [
        amSpecificCriteriaState
      ]
    }),
    AmSpecificCriteriaQueryModule,
    AmSpecificCriteriaListModule,
    AmSpecificCriteriaFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    TipInfoDrilldownModule,
    AuditTypeFindFormModule,
    LocationFindFormModule,
    SupplierFindFormModule,
    PartNumberFindFormModule,
    ProcessFindFormModule,
    TipAttributeDirectivesModule,
  ],
  declarations: [ AmSpecificCriteria ],
  
})
class AmSpecificCriteriaModule { }

export { AmSpecificCriteriaModule };
