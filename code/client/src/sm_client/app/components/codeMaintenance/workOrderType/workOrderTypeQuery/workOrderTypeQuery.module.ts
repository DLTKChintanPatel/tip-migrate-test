import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {workOrderTypeQueryState} from "./workOrderTypeQuery.state";
import {WorkOrderTypeQuery} from "./workOrderTypeQuery.component";

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                workOrderTypeQueryState
            ]
        }),
    ],
    declarations: [WorkOrderTypeQuery]
})
class WorkOrderTypeQueryModule { }

export { WorkOrderTypeQueryModule };