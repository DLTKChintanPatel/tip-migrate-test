import { CommonModule } from "@angular/common";
import {FormsModule} from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {revisionHistoryState} from "./revisionHistory.state";
// MIGRATION: UI-Router state disabled during Angular Router migration
import { RouterModule } from "@angular/router";
import {Activation} from './activation.component';
import {TipAttributeDirectivesModule} from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";
import {ToolTypeFindFormModule} from "src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import {StockRoomFindFormModule} from "src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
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
        Activation
    ],
})
class ActivationModule {
}

export {ActivationModule};
