import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {SixMonth} from "./sixMonth.component";
import {SixMonthState} from "./sixMonth.state";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                SixMonthState
            ]
        })
    ],
    declarations: [SixMonth]
})
class SixMonthModule {
}

export {SixMonthModule};