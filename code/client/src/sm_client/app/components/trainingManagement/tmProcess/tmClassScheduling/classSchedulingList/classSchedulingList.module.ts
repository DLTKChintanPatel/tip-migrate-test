import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";

import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module';

@NgModule({
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
            {
                path: '',
                loadComponent: () => import('./classSchedulingList.component').then(c => c.ClassSchedulingListComponent)
            }
]),
    ],
})
export class ClassSchedulingListModule {}