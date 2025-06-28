import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riClauseFormViewState } from './riClauseFormView.state';
import { RiClauseFormView } from './riClauseFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {TipAttachmentBarModule} from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {GenericCodeMaintenanceFormViewModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import {DxHtmlEditorModule} from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        UIRouterModule.forChild({
            states: [
                riClauseFormViewState
            ]
        }),
        TipAttachmentBarModule,
        DxHtmlEditorModule,
    ],
  declarations: [RiClauseFormView]
})
class RiClauseFormViewModule { }

export { RiClauseFormViewModule };
