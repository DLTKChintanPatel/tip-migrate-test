import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {ItemMasterAlternatePartsState} from [state file];
import {ItemMasterAlternateParts} from "./itemMasterAlternateParts.component";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        GridModule],
    declarations: [ItemMasterAlternateParts],})
class ItemMasterAlternatePartsModule {
}

export {ItemMasterAlternatePartsModule};
