import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amProcessToCommonCritState } from './amProcessToCommonCrit.state';
import {amProcessToCommonCritComponent} from './amProcessToCommonCrit.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {CommonCriteriaFindFormModule} from "../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {GenericCodeMaintenanceFormViewModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import {DxTextBoxModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        UIRouterModule.forChild({
            states: [
                amProcessToCommonCritState
            ]
        }),
        CommonCriteriaFindFormModule,
        GridModule,
        DxTextBoxModule,
    ],
  declarations: [amProcessToCommonCritComponent]
})
class AmProcessToCommonCritModule { }

export { AmProcessToCommonCritModule };
