import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {CustomerMasterContactState} from "./customerMasterContact.state";
import {CustomerMasterContact} from "./customerMasterContact.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                CustomerMasterContactState
            ]
        }),
        GridModule,
    ],
    declarations: [CustomerMasterContact]
})
class CustomerMasterContactModule {
}

export {CustomerMasterContactModule};