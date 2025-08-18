import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterOpportunityCount} from "./itemMasterOpportunityCount.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {ItemMasterOpportunityCountState} from "./itemMasterOpportunityCount.state";
import {OperationFindFormModule} from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import {ProcessFindFormModule} from "../../../common/findFormAngular/processFindForm/processFindForm.module";
import {LoginIdFindFormModule} from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {CommonModule} from "@angular/common";
import {DxTextBoxModule} from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        OperationFindFormModule,ProcessFindFormModule,
        LoginIdFindFormModule,
        GridModule,
        CommonModule,
        DxTextBoxModule,
    ],
    declarations: [ItemMasterOpportunityCount]
})
class ItemMasterOpportunityCountModule {
}

export {ItemMasterOpportunityCountModule};