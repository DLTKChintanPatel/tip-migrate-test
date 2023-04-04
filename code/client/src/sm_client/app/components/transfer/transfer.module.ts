import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TransferComponent } from "./transfer.component";
import { BrowserModule } from "@angular/platform-browser";
import { ComponentModule } from "../components.module";
import { FormsModule } from "@angular/forms";
import { HttpClientModule } from "@angular/common/http";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [ 
        CommonModule,
        BrowserModule,
        HttpClientModule,
        FormsModule,
        ComponentModule,
        TipAttachmentBarModule,
    ],
    declarations: [TransferComponent]
})
class TransferModule { }
export { TransferModule };