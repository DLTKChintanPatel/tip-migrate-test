import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { projectQueryState } from './projectQuery.state';
import { ProjectQuery } from './projectQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common'; 

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        projectQueryState
      ]
    }),
  ],
  declarations: [ProjectQuery]
})
class ProjectQueryModule { }

export { ProjectQueryModule };
