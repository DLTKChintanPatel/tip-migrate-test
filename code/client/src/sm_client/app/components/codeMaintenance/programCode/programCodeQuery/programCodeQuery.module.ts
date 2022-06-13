import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {programCodeQueryState} from "./programCodeQuery.state";
import {ProgramCodeQuery} from "./programCodeQuery.component";

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                programCodeQueryState
            ]
        }),
    ],
    declarations: [ProgramCodeQuery]
})
class ProgramCodeQueryModule { }

export { ProgramCodeQueryModule };