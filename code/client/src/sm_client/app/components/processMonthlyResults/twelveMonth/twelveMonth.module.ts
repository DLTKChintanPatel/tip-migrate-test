import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {TwelveMonth} from "./twelveMonth.component";
import {TwelveMonthState} from "./twelveMonth.state";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                TwelveMonthState
            ]
        }),
    ],
    declarations: [TwelveMonth]
})
class TwelveMonthModule {
}

export {TwelveMonthModule};