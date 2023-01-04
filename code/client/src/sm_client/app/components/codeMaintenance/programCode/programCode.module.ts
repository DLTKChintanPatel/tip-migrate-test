import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {UIRouterModule} from "@uirouter/angular";
import {programCodeState} from "./programCode.state";
import {ProgramCode} from "./programCode.component";
import {ProgramCodeQueryModule} from "./programCodeQuery/programCodeQuery.module";
import {ProgramCodeListModule} from "./programCodeList/programCodeList.module";
import {ProgramCodeFormViewModule} from "./programCodeFormView/programCodeFormView.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                programCodeState
            ]
        }),
        ProgramCodeQueryModule,
        ProgramCodeListModule,
        ProgramCodeFormViewModule
    ],
    declarations: [ProgramCode],
    entryComponents: [],
})

class ProgramCodeModule { }

export { ProgramCodeModule };