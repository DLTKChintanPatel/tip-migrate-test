import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
// MIGRATION: State import disabled
// import {InternalCustSerialNumRelFormViewState} from [state file];
import {InternalCustSerialNumRelFormView} from "./internalCustSerialNumRelFormView.component";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {TipAttachmentBarModule} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import {LocationFindFormModule} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import {ProjectFindFormModule} from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import {ContractFindFormModule} from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
// import {CustomerFindFormModule} from './internalCustSerialNumRelFormView.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        LocationFindFormModule,
        ProjectFindFormModule,
        ContractFindFormModule,
        InternalCustSerialNumRelFormView],
})
class InternalCustSerialNumRelFormViewModule { }

export { InternalCustSerialNumRelFormViewModule };
