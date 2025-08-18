import {FormsModule} from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {NgModule} from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {revisionHistoryState} from "./revisionHistory.state";
// MIGRATION: UI-Router state disabled during Angular Router migration
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router state disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {revisionHistoryState} from "./revisionHistory.state";
import {Activation} from './activation.component';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";
import {ToolTypeFindFormModule} from "../../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import {StockRoomFindFormModule} from "../../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import {
    NotificationTemplateFindFormModule
} from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxHtmlEditorModule,
        ToolTypeFindFormModule,
        StockRoomFindFormModule,
        NotificationTemplateFindFormModule,
    ],
    declarations: [Activation]
})
class ActivationModule {
}

export {ActivationModule};
