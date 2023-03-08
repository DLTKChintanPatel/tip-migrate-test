import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterOpportunityCount} from "./itemMasterOpportunityCount.component";
import {ItemMasterOpportunityCountState} from "./itemMasterOpportunityCount.state";
import {OperationFindFormModule} from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import {ProcessFindFormModule} from "../../../common/findFormAngular/processFindForm/processFindForm.module";
import {LoginIdFindFormModule} from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {CommonModule} from "@angular/common";
import {DxTextBoxModule} from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterOpportunityCountState
            ]
        }),
        OperationFindFormModule,
        ProcessFindFormModule,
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