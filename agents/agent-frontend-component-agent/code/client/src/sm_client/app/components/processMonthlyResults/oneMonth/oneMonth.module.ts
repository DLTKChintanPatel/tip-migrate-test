import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {OneMonth} from "./oneMonth.component";
import {OneMonthState} from "./oneMonth.state";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                OneMonthState
            ]
        }),
    ],
    declarations: [OneMonth]
})
class OneMonthModule {
}

export {OneMonthModule};