import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProjectQueryModule } from './projectQuery/projectQuery.module';
import { ProjectListModule } from './projectList/projectList.module';
import { ProjectFormViewModule } from './projectFormView/projectFormView.module';
import { Project }  from './project.component';
import { projectState } from './project.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        projectState
      ]
    }),
    ProjectQueryModule,
    ProjectListModule,
    ProjectFormViewModule
  ],
  declarations: [ Project ],
  entryComponents: []
})
class ProjectModule { }

export { ProjectModule };
