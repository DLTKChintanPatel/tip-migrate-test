import {NgModule} from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router disabled during Angular Router migration
// 
import { RouterModule } from "@angular/router";
import {DepartmentQueryModule} from "./departmentQuery/departmentQuery.module";
import {DepartmentListModule} from "./departmentList/departmentList.module";
import {DepartmentFormViewModule} from "./departmentFormView/departmentFormView.module";
import {Department} from "./department.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {departmentState} from './department.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        DepartmentQueryModule,
        DepartmentListModule,
        DepartmentFormViewModule
    ],
    declarations: [Department],
    
})

class DepartmentModule { }

export { DepartmentModule };