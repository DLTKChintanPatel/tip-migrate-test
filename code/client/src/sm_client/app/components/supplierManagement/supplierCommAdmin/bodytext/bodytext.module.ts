import {FormsModule} from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {bodytextState} from [state file];
import {TipAttributeDirectivesModule} from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import {Bodytext} from "./bodytext.component";
import {DxHtmlEditorModule} from "devextreme-angular";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DxHtmlEditorModule],
    declarations: [Bodytext],
})
class BodytextModule {
}

export {BodytextModule};
