import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {OneMonth} from "./oneMonth.component";
// import {OneMonthState} from './oneMonth.component'; // MIGRATION: State not exported

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [OneMonth],
})
class OneMonthModule {
}

export {OneMonthModule};