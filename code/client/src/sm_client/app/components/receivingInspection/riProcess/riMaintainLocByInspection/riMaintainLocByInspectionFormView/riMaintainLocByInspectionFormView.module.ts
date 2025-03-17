import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riMaintainLocByInspectionFormViewState } from './riMaintainLocByInspectionFormView.state';
import { RiMaintainLocByInspectionFormView } from './riMaintainLocByInspectionFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import {LocationFindFormModule} from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import {WarehouseFindFormModule} from "../../../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        UIRouterModule.forChild({
            states: [
                riMaintainLocByInspectionFormViewState
            ]
        }),
        LocationFindFormModule,
        WarehouseFindFormModule,
    ],
  declarations: [RiMaintainLocByInspectionFormView]
})
class RiMaintainLocByInspectionFormViewModule { }

export { RiMaintainLocByInspectionFormViewModule };
