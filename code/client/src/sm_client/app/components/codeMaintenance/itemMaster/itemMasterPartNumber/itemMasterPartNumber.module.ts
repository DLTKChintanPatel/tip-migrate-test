import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterPartNumber} from "./itemMasterPartNumber.component";
import {ItemMasterPartNumberState} from "./itemMasterPartNumber.state";
import {TipAdminUiDrawerModule} from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import {TipUiSortableModule} from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import {TipQaUiModule} from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterPartNumberState
            ]
        }),
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule,
    ],
    declarations: [ItemMasterPartNumber]
})
class ItemMasterPartNumberModule {
}

export {ItemMasterPartNumberModule};