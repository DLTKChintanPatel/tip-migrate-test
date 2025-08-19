import {NgModule} from "@angular/core";
import {} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {TwelveMonth} from "./twelveMonth.component";
import {TwelveMonthState} from "./twelveMonth.state";

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [TwelveMonth]
})
class TwelveMonthModule {
}

export {TwelveMonthModule};