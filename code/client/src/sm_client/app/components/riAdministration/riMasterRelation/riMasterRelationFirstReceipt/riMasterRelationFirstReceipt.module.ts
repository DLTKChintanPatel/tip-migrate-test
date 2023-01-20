import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riMasterRelationFirstReceiptState } from './riMasterRelationFirstReceipt.state';
import { RiMasterRelationFirstReceipt } from './riMasterRelationFirstReceipt.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";

@NgModule({
    declarations: [RiMasterRelationFirstReceipt],
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        DxCheckBoxModule,
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                riMasterRelationFirstReceiptState
            ]
        }),
        TipInfoDrilldownModule
    ]
})
class RiMasterRelationFirstReceiptModule { }

export { RiMasterRelationFirstReceiptModule };
