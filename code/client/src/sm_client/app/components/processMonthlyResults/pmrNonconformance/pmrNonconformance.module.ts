import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {PmrNonconformance} from "./pmrNonconformance.component";
import {PmrNonconformanceState} from "./pmrNonconformance.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                PmrNonconformanceState
            ]
        }),
        GridModule,
    ],
    declarations: [PmrNonconformance]
})
class PmrNonconformanceModule {
}

export {PmrNonconformanceModule};