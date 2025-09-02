import { CommonModule } from "@angular/common";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {FormsModule} from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {revisionHistoryState} from [state file];
// MIGRATION: UI-Router state disabled during Angular Router migration
import { RouterModule } from "@angular/router";
import {Validation} from './validation.component';
import {TipAttributeDirectivesModule} from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule, DxTextBoxModule} from "devextreme-angular";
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
        Validation
    ],
})
class ValidationModule {
}

export {ValidationModule};
