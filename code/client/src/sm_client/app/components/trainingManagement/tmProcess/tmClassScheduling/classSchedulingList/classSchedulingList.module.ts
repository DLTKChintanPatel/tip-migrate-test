import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// import { classSchedulingListState } from ...;
import { ClassSchedulingListComponent } from "./classSchedulingList.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ClassSchedulingListComponent],
})
export class ClassSchedulingListModule {}