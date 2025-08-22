import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {FormsModule} from "@angular/forms";
import {ItemMasterOpportunityCount} from "./itemMasterOpportunityCount.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {ItemMasterOpportunityCountState} from [state file];
import {OperationFindFormModule} from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import {ProcessFindFormModule} from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import {LoginIdFindFormModule} from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {CommonModule} from "@angular/common";
import {DxTextBoxModule} from 'devextreme-angular';

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        OperationFindFormModule, ProcessFindFormModule,
        LoginIdFindFormModule,
        GridModule,
        CommonModule,
        DxTextBoxModule,
        ItemMasterOpportunityCount
    ],
})
class ItemMasterOpportunityCountModule {
}

export {ItemMasterOpportunityCountModule};