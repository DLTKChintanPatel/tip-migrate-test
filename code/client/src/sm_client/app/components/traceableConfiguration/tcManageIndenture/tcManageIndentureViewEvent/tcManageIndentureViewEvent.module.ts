import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {tcManageIndentureViewEventState} from "./tcManageIndentureViewEvent.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ]
})

class TcManageIndentureViewEventModule{ }
export { TcManageIndentureViewEventModule }