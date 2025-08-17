import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";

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
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule
    ],
    declarations: [
        TaskPlanTemplateFindFormComponent
    ],
    exports: [
        TaskPlanTemplateFindFormComponent
    ]
})
class TaskPlanTemplateFindFormModule { }

export { TaskPlanTemplateFindFormModule };