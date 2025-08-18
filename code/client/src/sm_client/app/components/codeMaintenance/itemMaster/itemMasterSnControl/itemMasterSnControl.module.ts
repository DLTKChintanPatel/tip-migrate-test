import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterSnControl} from "./itemMasterSnControl.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {ItemMasterSnControlState} from "./itemMasterSnControl.state";
import {PartNumberFindFormModule} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        PartNumberFindFormModule,TipAttributeDirectivesModule,
        CommonModule,
    ],
    declarations: [ItemMasterSnControl]
})
class ItemMasterSnControlModule {
}

export {ItemMasterSnControlModule};