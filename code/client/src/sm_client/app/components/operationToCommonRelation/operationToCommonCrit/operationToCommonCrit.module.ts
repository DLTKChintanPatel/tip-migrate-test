// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import { NgModule } from "@angular/core";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {OperationToCommonCrit} from "./operationToCommonCrit.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {OperationToCommonCritState} from [state file];
import {CommonCriteriaFindFormModule} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {DxTextBoxModule} from "devextreme-angular";
import {WarehouseFindFormModule} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CommonCriteriaFindFormModule,
        WarehouseFindFormModule,
        DxTextBoxModule,
        GridModule,
        OperationToCommonCrit
    ],
})
class OperationToCommonCritModule { }

export { OperationToCommonCritModule };
