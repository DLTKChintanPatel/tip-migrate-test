import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {CustomerMasterContactState} from "./customerMasterContact.state";
import {CustomerMasterContact} from "./customerMasterContact.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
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