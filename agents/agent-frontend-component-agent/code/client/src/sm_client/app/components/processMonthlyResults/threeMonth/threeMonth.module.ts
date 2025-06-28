import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ThreeMonthState} from "./threeMonth.state";
import {ThreeMonth} from "./threeMonth.component";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                ThreeMonthState
            ]
        })
    ],
    declarations: [ThreeMonth]
})
class ThreeMonthModule {
}

export {ThreeMonthModule};