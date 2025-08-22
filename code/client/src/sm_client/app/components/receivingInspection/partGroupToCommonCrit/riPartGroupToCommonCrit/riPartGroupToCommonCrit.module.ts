import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import {DxCheckBoxModule, DxTextBoxModule} from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import {GenericCodeMaintenanceQueryModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

// MIGRATION: State import disabled
// import {RiPartGroupToCommonCritState} from [state file];
import {RiPartGroupToCommonCrit} from "./riPartGroupToCommonCrit.component";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {CommonCriteriaFindFormModule} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {WarehouseFindFormModule} from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxCheckBoxModule,
        GridModule,
        CommonCriteriaFindFormModule,
        WarehouseFindFormModule,
        DxTextBoxModule,
        RiPartGroupToCommonCrit
    ],
})
class RiPartGroupToCommonCritModule { }

export { RiPartGroupToCommonCritModule };
