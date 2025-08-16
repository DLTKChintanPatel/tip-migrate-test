import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

import { LanguageOptionsComponent } from './languageOptions.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule],
    declarations: [
        LanguageOptionsComponent
    ],
    exports: [
        LanguageOptionsComponent
    ]
})
class LanguageOptionsModule { }

export { LanguageOptionsModule };
