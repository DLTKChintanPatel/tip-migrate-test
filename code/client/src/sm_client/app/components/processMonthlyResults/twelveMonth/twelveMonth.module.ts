import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {TwelveMonth} from "./twelveMonth.component";
// import {TwelveMonthState} from './twelveMonth.component'; // MIGRATION: State not exported, using TwelveMonth instead

@NgModule({
    imports: [
        FormsModule,
        TwelveMonth,
    ],
})
class TwelveMonthModule {
}

export {TwelveMonthModule};