import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TaskCodeFormViewState } from './taskCodeFormView.state';
import { TaskCodeFormView } from './taskCodeFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    SkillLevelFindFormModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        TaskCodeFormViewState
      ]
    }),
  ],
  declarations: [TaskCodeFormView]
})
class TaskCodeFormViewModule { }

export { TaskCodeFormViewModule };