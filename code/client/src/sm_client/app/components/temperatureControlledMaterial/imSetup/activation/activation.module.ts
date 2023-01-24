import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {activationState} from './activation.state';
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
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                activationState
            ]
        }),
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
