import {FormsModule} from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {introductionState} from './introduction.state';
import {Introduction} from './introduction.component';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DxHtmlEditorModule,],
    declarations: [Introduction]
})
class IntroductionModule {
}

export {IntroductionModule};
