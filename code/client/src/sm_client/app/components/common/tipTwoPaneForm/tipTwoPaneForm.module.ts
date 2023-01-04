import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipTwoPaneFormComponent } from "./tipTwoPaneForm.component";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
    declarations: [TipTwoPaneFormComponent],
    exports: [
        TipTwoPaneFormComponent
    ]
})
class TipTwoPaneFormModule { }

export { TipTwoPaneFormModule };