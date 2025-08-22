import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";

import {riPartGroupToCommonRelationState} from "./riPartGroupToCommonRelationState";
import {PartGroupToCommonRelation} from "./riPartGroupToCommonRelation.component";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {GenericCodeMaintenanceQueryModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {RiPartGroupListModule} from "./riPartGroupList/riPartGroupList.module";
import {RiPartGroupQueryModule} from "./riPartGroupQuery/riPartGroupQuery.module";
import {RiPartGroupToCommonCritModule} from "./riPartGroupToCommonCrit/riPartGroupToCommonCrit.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RiPartGroupListModule,
        RiPartGroupQueryModule,
        RiPartGroupToCommonCritModule,
        PartGroupToCommonRelation
    ],
})
class PartGroupToCommonRelationModule { }

export { PartGroupToCommonRelationModule };
