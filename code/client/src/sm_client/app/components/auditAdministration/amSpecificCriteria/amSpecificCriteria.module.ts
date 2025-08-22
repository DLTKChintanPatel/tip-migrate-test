import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { AmSpecificCriteriaQueryModule } from './amSpecificCriteriaQuery/amSpecificCriteriaQuery.module';
import { AmSpecificCriteriaListModule } from './amSpecificCriteriaList/amSpecificCriteriaList.module';
import { AmSpecificCriteriaFormViewModule } from './amSpecificCriteriaFormView/amSpecificCriteriaFormView.module';
import { AmSpecificCriteria }  from './amSpecificCriteria.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { AuditTypeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/auditTypeFindForm/auditTypeFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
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
        AmSpecificCriteria
    ],
})
class AmSpecificCriteriaModule { }

export { AmSpecificCriteriaModule };
