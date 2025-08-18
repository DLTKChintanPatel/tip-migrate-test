import {NgModule} from "@angular/core";
// MIGRATION: UI-Router disabled during Angular Router migration
// import {} from "@uirouter/angular";
import {RouterModule} from "@angular/router";
import {FormsModule} from "@angular/forms";
import {PmrNonconformance} from "./pmrNonconformance.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {PmrNonconformanceState} from "./pmrNonconformance.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule
    ],
    declarations: [PmrNonconformance]
})
class PmrNonconformanceModule {
}

export {PmrNonconformanceModule};