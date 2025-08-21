import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: State import disabled
// import {departmentQueryState} from [state file];
import {DepartmentQuery} from './departmentQuery.component';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [DepartmentQuery],
})
class DepartmentQueryModule { }

export { DepartmentQueryModule };