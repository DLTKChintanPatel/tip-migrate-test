import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TaskCodeQueryState } from './taskCodeQuery.state';
import { TaskCodeQuery } from './taskCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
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