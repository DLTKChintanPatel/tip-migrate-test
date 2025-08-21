import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {Qualitative} from "./qualitative.component";
// MIGRATION: State import disabled
// import {QualitativeState} from [state file];
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        Qualitative,
    ],
})
class QualitativeModule {
}

export {QualitativeModule};