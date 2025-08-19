import {NgModule} from "@angular/core";
import {} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ThreeMonthState} from "./threeMonth.state";
import {ThreeMonth} from "./threeMonth.component";

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ThreeMonth]
})
class ThreeMonthModule {
}

export {ThreeMonthModule};