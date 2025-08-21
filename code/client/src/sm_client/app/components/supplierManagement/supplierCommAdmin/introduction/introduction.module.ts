import {FormsModule} from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {introductionState} from [state file];
import {Introduction} from './introduction.component';
import {TipAttributeDirectivesModule} from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DxHtmlEditorModule],
    declarations: [Introduction],})
class IntroductionModule {
}

export {IntroductionModule};
