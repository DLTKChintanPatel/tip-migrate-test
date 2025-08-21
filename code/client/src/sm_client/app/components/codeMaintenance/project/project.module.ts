import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { ProjectQueryModule } from './projectQuery/projectQuery.module';
import { ProjectListModule } from './projectList/projectList.module';
import { ProjectFormViewModule } from './projectFormView/projectFormView.module';
import { Project }  from './project.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        ProjectQueryModule,ProjectListModule,
    ProjectFormViewModule
    ],
  declarations: [ Project ],
  
})
class ProjectModule { }

export { ProjectModule };
