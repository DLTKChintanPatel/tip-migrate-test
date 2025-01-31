import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { TaskCodeQueryState } from './taskCodeQuery.state';
import { TaskCodeQuery } from './taskCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    CommonModule,
    SkillLevelFindFormModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        TaskCodeQueryState
      ]
    }),
  ],
  declarations: [TaskCodeQuery]
})

class TaskCodeQueryModule { }

export { TaskCodeQueryModule };