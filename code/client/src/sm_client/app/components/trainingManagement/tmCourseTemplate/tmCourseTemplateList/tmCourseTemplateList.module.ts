import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
            {
                path: '',
                loadComponent: () => import('./tmCourseTemplateList.component').then(c => c.TmCourseTemplateList)
            }
]),
    ],
})

export class TmCourseTemplateListModule {}