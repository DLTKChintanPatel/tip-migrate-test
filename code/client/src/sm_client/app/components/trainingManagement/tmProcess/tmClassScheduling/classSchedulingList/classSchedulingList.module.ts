import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { classSchedulingListState } from "./classSchedulingList.state";
import { ClassSchedulingListComponent } from "./classSchedulingList.component";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../../../tipBasicComponents/query-builder/query-builder.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
          states: [classSchedulingListState]
        }),
    ],
    declarations: [ClassSchedulingListComponent],
})
export class ClassSchedulingListModule {}