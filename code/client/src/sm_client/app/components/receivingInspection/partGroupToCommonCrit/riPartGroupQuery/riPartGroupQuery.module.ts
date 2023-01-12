import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {GenericCodeMaintenanceQueryModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {CountryCodeFindFormModule} from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";

import {riPartGroupQueryState} from "./riPartGroupQuery.state";
import {RiPartGroupQuery} from "./riPartGroupQuery.component";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        UIRouterModule.forChild({
            states: [
                riPartGroupQueryState
            ]
        }),
        DxCheckBoxModule,
    ],
    declarations: [RiPartGroupQuery]
})
class RiPartGroupQueryModule { }

export { RiPartGroupQueryModule };
