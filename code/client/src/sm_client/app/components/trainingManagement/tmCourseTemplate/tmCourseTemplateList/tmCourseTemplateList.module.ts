import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
//, MIGRATION: State import disabled
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TmCourseTemplateListComponent } from './tmCourseTemplateList.component';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
   path: '',
    component: TmCourseTemplateListComponent,
  }
]),
    ],
    declarations: [
        TmCourseTemplateListComponent
    ],
})

class TmCourseTemplateListModule{};
export {TmCourseTemplateListModule};