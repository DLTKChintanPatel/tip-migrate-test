import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {CustomerMasterPartNumber} from "./customerMasterPartNumber.component";
import {CustomerMasterPartNumberState} from "./customerMasterPartNumber.state";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {PartNumberFindFormModule} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {PartFamilyFindFormModule} from "../../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                CustomerMasterPartNumberState
            ]
        }),
        GridModule,
        PartNumberFindFormModule,
        PartFamilyFindFormModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [CustomerMasterPartNumber]
})
class CustomerMasterPartNumberModule {
}

export {CustomerMasterPartNumberModule};