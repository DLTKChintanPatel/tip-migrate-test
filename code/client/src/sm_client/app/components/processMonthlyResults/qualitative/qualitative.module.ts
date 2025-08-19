import {NgModule} from "@angular/core";
import {} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {Qualitative} from "./qualitative.component";
import {QualitativeState} from "./qualitative.state";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [Qualitative]
})
class QualitativeModule {
}

export {QualitativeModule};