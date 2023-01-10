import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { MotdPopUp } from "./motdPopUp.component";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarModule
    ],
    declarations: [ MotdPopUp ]
})

export class MotdPopUpModule {};