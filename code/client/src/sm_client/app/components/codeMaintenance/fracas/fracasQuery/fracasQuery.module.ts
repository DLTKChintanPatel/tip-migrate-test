import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {fracasQueryState} from "./fracasQuery.state";
import {FracasQuery} from "./fracasQuery.component";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                fracasQueryState
            ]
        }),
    ],
    declarations: [FracasQuery]
})
class FracasQueryModule { }

export { FracasQueryModule };
