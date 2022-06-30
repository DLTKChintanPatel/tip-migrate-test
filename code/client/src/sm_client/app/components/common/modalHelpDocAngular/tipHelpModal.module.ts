import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipHelpModalComponent } from "./tipHelpModal.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
    ],
    declarations: [TipHelpModalComponent],
    exports: [
        TipHelpModalComponent
    ],
})
class TipHelpModalModule { }

export { TipHelpModalModule };