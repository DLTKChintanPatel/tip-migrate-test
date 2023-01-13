import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { IpGlobalParamsComments } from "./ipGlobalParamsComments.component";
import { ipGlobalParamsCommentsState } from "./ipGlobalParamsComments.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
       TipAttachmentBarModule,
       DxHtmlEditorModule,
       UIRouterModule.forChild({
        states: [
            ipGlobalParamsCommentsState    
        ]
    })
    ],
    declarations: [IpGlobalParamsComments]
   
})
class IpGlobalParamsCommentsModule {};

export { IpGlobalParamsCommentsModule };