import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {GenericCodeMaintenanceQueryModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {riPartGroupListState} from "./riPartGroupList.state";
import {RiPartGroupList} from "./riPartGroupList.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";




@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        UIRouterModule.forChild({
            states: [
                riPartGroupListState
            ]
        }),
        GridModule,
    ],
    declarations: [RiPartGroupList]
})
class RiPartGroupListModule { }

export { RiPartGroupListModule };
