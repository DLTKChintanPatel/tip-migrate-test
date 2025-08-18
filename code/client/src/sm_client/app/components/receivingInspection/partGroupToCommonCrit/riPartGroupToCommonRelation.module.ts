import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";

import {riPartGroupToCommonRelationState} from "./riPartGroupToCommonRelationState";
import {PartGroupToCommonRelation} from "./riPartGroupToCommonRelation.component";
import {TipAttributeDirectivesModule} from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {GenericCodeMaintenanceQueryModule} from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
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
        RiPartGroupToCommonCritModule
    ],
    declarations: [PartGroupToCommonRelation]
})
class PartGroupToCommonRelationModule { }

export { PartGroupToCommonRelationModule };
