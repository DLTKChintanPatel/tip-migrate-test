import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {ItemMasterAlternatePartsState} from "./itemMasterAlternateParts.state";
import {ItemMasterAlternateParts} from "./itemMasterAlternateParts.component";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,],
    declarations: [ItemMasterAlternateParts]
})
class ItemMasterAlternatePartsModule {
}

export {ItemMasterAlternatePartsModule};
