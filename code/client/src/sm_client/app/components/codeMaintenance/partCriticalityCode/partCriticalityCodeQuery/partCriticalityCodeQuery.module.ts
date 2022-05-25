import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { partCriticalityCodeQueryState } from "./partCriticalityCodeQuery.state";
import { PartCriticalityCodeQuery} from "./partCriticalityCodeQuery.component";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                partCriticalityCodeQueryState
            ]
        }),
    ],
    declarations: [PartCriticalityCodeQuery],
})

class PartCriticalityCodeQueryModule { }

export { PartCriticalityCodeQueryModule };