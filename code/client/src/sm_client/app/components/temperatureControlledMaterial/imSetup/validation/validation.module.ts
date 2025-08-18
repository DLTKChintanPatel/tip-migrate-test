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
import {Validation} from './validation.component';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule, DxTextBoxModule} from "devextreme-angular";
import {
    NotificationTemplateFindFormModule
} from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import {LocationFindFormModule} from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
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
        NotificationTemplateFindFormModule,
        LocationFindFormModule,
        GridModule,
        DxTextBoxModule,
    ],
    declarations: [Validation]
})
class ValidationModule {
}

export {ValidationModule};
