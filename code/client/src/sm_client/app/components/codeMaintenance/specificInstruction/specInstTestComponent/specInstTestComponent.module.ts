import { Injector, NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { SpecInstTestComponent } from "./specInstTestComponent.component";
import { createCustomElement} from '@angular/elements';
import { SpecInstTextButtonModule } from "../specInstTextButtonComponent/specInstTextButton.module";

@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
        SpecInstTextButtonModule
    ],
    declarations: [SpecInstTestComponent],
    exports: [SpecInstTestComponent],
    
})
export class SpecInstTestComponentModule {

    
} 