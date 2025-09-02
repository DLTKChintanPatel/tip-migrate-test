import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TaskCode } from "./taskCode.component";
// MIGRATION: State import disabled
// import { TaskCodeState} from [state file];
import { TaskCodeFormViewModule } from "./taskCodeFormView/taskCodeFormView.module";
import { TaskCodeListModule } from "./taskCodeList/taskCodeList.module";
import { TaskCodeQueryModule } from './taskCodeQuery/taskCodeQuery.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        TaskCodeFormViewModule,
        TaskCodeListModule,
        TaskCodeQueryModule,
        TaskCode
    ],
})
class TaskCodeModule { }

export { TaskCodeModule };