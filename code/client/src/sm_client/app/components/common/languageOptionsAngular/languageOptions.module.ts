import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";
import { LanguageOptionsComponent } from './languageOptions.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
    ],
    declarations: [
        LanguageOptionsComponent
    ],
    exports: [
        LanguageOptionsComponent
    ]
})
class LanguageOptionsModule { }

export { LanguageOptionsModule };
