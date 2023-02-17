import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterAlternatePartsState} from "./itemMasterAlternateParts.state";
import {ItemMasterAlternateParts} from "./itemMasterAlternateParts.component";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterAlternatePartsState
            ]
        }),
        GridModule,
    ],
    declarations: [ItemMasterAlternateParts]
})
class ItemMasterAlternatePartsModule {
}

export {ItemMasterAlternatePartsModule};