import { NgModule } from "@angular/core";
import {FormsModule} from "@angular/forms";
import {PmrCorrectiveAction} from "./pmrCorrectiveAction.component";
// MIGRATION: State import disabled
// import {PmrCorrectiveActionState} from [state file];
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
    GridModule
    ],
    declarations: [PmrCorrectiveAction],})
class PmrCorrectiveActionModule {
}

export {PmrCorrectiveActionModule};