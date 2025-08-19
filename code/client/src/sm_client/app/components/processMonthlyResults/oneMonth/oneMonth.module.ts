import {NgModule} from "@angular/core";
import {} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {OneMonth} from "./oneMonth.component";
import {OneMonthState} from "./oneMonth.state";

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [OneMonth]
})
class OneMonthModule {
}

export {OneMonthModule};