import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TaskCode } from "./taskCode.component";
import { TaskCodeState} from './taskCode.state';
import { TaskCodeFormViewModule } from "./taskCodeFormView/taskCodeFormView.module";
import { TaskCodeListModule } from "./taskCodeList/taskCodeList.module";
import { TaskCodeQueryModule } from "./taskCodeQuery/taskCodeQuery.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        TaskCodeState
      ]
    }),
    TaskCodeFormViewModule,
    TaskCodeListModule,
    TaskCodeQueryModule
  ],
  declarations: [ TaskCode ],
  entryComponents: []
})
class TaskCodeModule { }

export { TaskCodeModule };