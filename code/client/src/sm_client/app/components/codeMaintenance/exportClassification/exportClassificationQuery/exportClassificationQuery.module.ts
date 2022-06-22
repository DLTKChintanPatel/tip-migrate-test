import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {exportClassificationQueryState} from "./exportClassificationQuery.state";
import {ExportClassificationQuery} from "./exportClassificationQuery.component";

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                exportClassificationQueryState
            ]
        }),
    ],
    declarations: [ExportClassificationQuery]
})
class ExportClassificationQueryModule { }

export { ExportClassificationQueryModule };