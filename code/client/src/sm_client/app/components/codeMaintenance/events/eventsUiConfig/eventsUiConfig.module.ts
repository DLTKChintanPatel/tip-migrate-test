import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {eventsUiConfigState} from "./eventsUiConfig.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                eventsUiConfigState
            ]
        }),
    ],
    entryComponents: []
})
class EventsUiConfigModule { }

export { EventsUiConfigModule };