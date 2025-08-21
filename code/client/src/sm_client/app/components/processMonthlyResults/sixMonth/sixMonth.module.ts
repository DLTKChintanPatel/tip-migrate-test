import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {SixMonth} from "./sixMonth.component";
// import {SixMonthState} from './sixMonth.component'; // MIGRATION: State not exported

@NgModule({
    imports: [
        FormsModule,
        SixMonth,
    ],
})
class SixMonthModule {
}

export {SixMonthModule};