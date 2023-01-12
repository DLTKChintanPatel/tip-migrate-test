import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import {DxCheckBoxModule, DxTextBoxModule} from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {GenericCodeMaintenanceQueryModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

import {RiPartGroupToCommonCritState} from "./riPartGroupToCommonCrit.state";
import {RiPartGroupToCommonCrit} from "./riPartGroupToCommonCrit.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {CommonCriteriaFindFormModule} from "../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {WarehouseFindFormModule} from "../../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        UIRouterModule.forChild({
            states: [
                RiPartGroupToCommonCritState
            ]
        }),
        GridModule,
        CommonCriteriaFindFormModule,
        WarehouseFindFormModule,
        DxTextBoxModule
    ],
    declarations: [RiPartGroupToCommonCrit]
})
class RiPartGroupToCommonCritModule { }

export { RiPartGroupToCommonCritModule };
