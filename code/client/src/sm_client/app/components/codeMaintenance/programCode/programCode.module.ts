import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {programCodeState} from "./programCode.state";
import {ProgramCode} from "./programCode.component";
import {ProgramCodeQueryModule} from "./programCodeQuery/programCodeQuery.module";
import {ProgramCodeListModule} from "./programCodeList/programCodeList.module";
import {ProgramCodeFormViewModule} from "./programCodeFormView/programCodeFormView.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        ProgramCodeQueryModule,ProgramCodeListModule,
        ProgramCodeFormViewModule
    ],
    declarations: [ProgramCode],
    
})

class ProgramCodeModule { }

export { ProgramCodeModule };