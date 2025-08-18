import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import {DxCheckBoxModule, DxTextBoxModule} from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import {GenericCodeMaintenanceQueryModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        CommonCriteriaFindFormModule,
        WarehouseFindFormModule,
        DxTextBoxModule
    ],
    declarations: [RiPartGroupToCommonCrit]
})
class RiPartGroupToCommonCritModule { }

export { RiPartGroupToCommonCritModule };
