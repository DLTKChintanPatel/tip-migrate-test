import {NgModule} from "@angular/core";
import {} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {SixMonth} from "./sixMonth.component";
import {SixMonthState} from "./sixMonth.state";

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SixMonth]
})
class SixMonthModule {
}

export {SixMonthModule};