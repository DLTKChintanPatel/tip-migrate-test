import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
// MIGRATION: State import disabled
// import {ThreeMonthState} from [state file];
import {ThreeMonth} from './threeMonth.component';

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [ThreeMonth],
})
class ThreeMonthModule {
}

export {ThreeMonthModule};