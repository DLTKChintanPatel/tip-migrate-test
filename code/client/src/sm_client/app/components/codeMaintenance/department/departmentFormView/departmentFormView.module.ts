import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: State import disabled
// import {departmentFormViewState} from [state file];
import {DepartmentFormView} from "./departmentFormView.component";
import {DxCheckBoxModule} from 'devextreme-angular';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [DepartmentFormView],
})
class DepartmentFormViewModule { }

export { DepartmentFormViewModule };