import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {departmentFormViewState} from "./departmentFormView.state";
import {DepartmentFormView} from "./departmentFormView.component";
import {DxCheckBoxModule} from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                departmentFormViewState
            ]
        }),
    ],
    declarations: [DepartmentFormView]
})
class DepartmentFormViewModule { }

export { DepartmentFormViewModule };