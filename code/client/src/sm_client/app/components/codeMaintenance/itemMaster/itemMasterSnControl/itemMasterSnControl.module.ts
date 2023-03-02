import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterSnControl} from "./itemMasterSnControl.component";
import {ItemMasterSnControlState} from "./itemMasterSnControl.state";
import {PartNumberFindFormModule} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterSnControlState
            ]
        }),
        PartNumberFindFormModule,
        TipAttributeDirectivesModule,
        CommonModule,
    ],
    declarations: [ItemMasterSnControl]
})
class ItemMasterSnControlModule {
}

export {ItemMasterSnControlModule};