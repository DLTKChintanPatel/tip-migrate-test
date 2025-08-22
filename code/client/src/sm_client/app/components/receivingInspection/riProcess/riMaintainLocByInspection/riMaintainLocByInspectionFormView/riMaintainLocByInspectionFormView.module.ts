import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiMaintainLocByInspectionFormView } from './riMaintainLocByInspectionFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import {LocationFindFormModule} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import {WarehouseFindFormModule} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately,
        LocationFindFormModule,
        WarehouseFindFormModule,
        RiMaintainLocByInspectionFormView
    ],
})
class RiMaintainLocByInspectionFormViewModule { }

export { RiMaintainLocByInspectionFormViewModule };
