import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {PmrCorrectiveAction} from "./pmrCorrectiveAction.component";
import {PmrCorrectiveActionState} from "./pmrCorrectiveAction.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                PmrCorrectiveActionState
            ]
        }),
        GridModule,
    ],
    declarations: [PmrCorrectiveAction]
})
class PmrCorrectiveActionModule {
}

export {PmrCorrectiveActionModule};