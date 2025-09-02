import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { TaskPlanTemplateFindFormComponent } from "./taskPlanTemplateFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule,
        TaskPlanTemplateFindFormComponent
    ],
    exports: [
        TaskPlanTemplateFindFormComponent
    ],
})
class TaskPlanTemplateFindFormModule { }

export { TaskPlanTemplateFindFormModule };