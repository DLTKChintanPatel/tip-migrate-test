import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {TipAttributeDirectivesModule} from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {InternalCustSerialNumRelFormViewState} from "./internalCustSerialNumRelFormView.state";
import {InternalCustSerialNumRelFormView} from "./internalCustSerialNumRelFormView.component";
import {GridModule} from "../../../../tipBasicComponents/grid/grid.module";
import {TipAttachmentBarModule} from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import {LocationFindFormModule} from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import {ProjectFindFormModule} from "../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import {ContractFindFormModule} from "../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import {CustomerFindFormModule} from "../../../../common/findFormAngular/customerFindForm/customerFindForm.module";




@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                InternalCustSerialNumRelFormViewState
            ]
        }),
        GridModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        LocationFindFormModule,
        ProjectFindFormModule,
        ContractFindFormModule,
        CustomerFindFormModule,
    ],
    declarations: [InternalCustSerialNumRelFormView]
})
class InternalCustSerialNumRelFormViewModule { }

export { InternalCustSerialNumRelFormViewModule };
