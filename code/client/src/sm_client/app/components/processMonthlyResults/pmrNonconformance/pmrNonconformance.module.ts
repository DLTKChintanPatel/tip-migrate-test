import { NgModule } from "@angular/core";
// MIGRATION: UI-Router disabled during Angular Router migration
// 
import {} from "@angular/router";
import {FormsModule} from "@angular/forms";
import {PmrNonconformance} from "./pmrNonconformance.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {PmrNonconformanceState} from [state file];
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
        GridModule
    ],
    declarations: [PmrNonconformance],})
class PmrNonconformanceModule {
}

export {PmrNonconformanceModule};