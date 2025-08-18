import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {CustomerMasterContactState} from "./customerMasterContact.state";
import {CustomerMasterContact} from "./customerMasterContact.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
    ],
    declarations: [CustomerMasterContact]
})
class CustomerMasterContactModule {
}

export {CustomerMasterContactModule};