import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProjectQueryModule } from './projectQueryMigration/projectQuery.module';
import { ProjectListModule } from './projectListMigration/projectList.module';
import { ProjectFormViewModule } from './projectFormViewMigration/projectFormView.module';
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
