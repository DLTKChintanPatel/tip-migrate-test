import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from 'devextreme-angular';

import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';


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
        UIRouterModule.forChild({
            states: [
                riPartGroupToCommonRelationState
            ]
        }),
        RiPartGroupListModule,
        RiPartGroupQueryModule,
        RiPartGroupToCommonCritModule
    ],
    declarations: [PartGroupToCommonRelation]
})
class PartGroupToCommonRelationModule { }

export { PartGroupToCommonRelationModule };
