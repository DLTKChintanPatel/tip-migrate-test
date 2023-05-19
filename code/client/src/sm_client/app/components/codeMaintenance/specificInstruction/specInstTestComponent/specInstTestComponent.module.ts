import { Injector, NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { SpecInstTestComponent } from "./specInstTestComponent.component";
import { createCustomElement} from '@angular/elements';

@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
    ],
    declarations: [SpecInstTestComponent],
    exports: [SpecInstTestComponent],
    
})
export class SpecInstTestComponentModule {

    
} 