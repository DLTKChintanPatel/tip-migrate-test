import {NgModule} from "@angular/core";
import {} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {PmrCorrectiveAction} from "./pmrCorrectiveAction.component";
import {PmrCorrectiveActionState} from "./pmrCorrectiveAction.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule        GridModule
    ],
    declarations: [PmrCorrectiveAction]
})
class PmrCorrectiveActionModule {
}

export {PmrCorrectiveActionModule};