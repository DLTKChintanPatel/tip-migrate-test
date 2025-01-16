import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { RiMasterRelationFormView } from './riMasterRelationSkipLot.component';
import { riMasterRelationFormViewState } from './riMasterRelationSkipLot.state';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        DxCheckBoxModule,
        CommonModule,
        GridModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                riMasterRelationFormViewState
            ]
        }),
        TipInfoDrilldownModule
    ],
    declarations: [RiMasterRelationFormView],
})
class RiMasterRelationFormViewModule { }

export { RiMasterRelationFormViewModule };
