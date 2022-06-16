import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {departmentQueryState} from "./departmentQuery.state";
import {DepartmentQuery} from "./departmentQuery.component";

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                departmentQueryState
            ]
        }),
    ],
    declarations: [DepartmentQuery]
})
class DepartmentQueryModule { }

export { DepartmentQueryModule };