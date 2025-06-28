import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { ApqListComponent } from "./apqList.component";
import { apqListState } from "./apqList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
          states: [
            apqListState
          ]
        }),
    ],
    declarations: [
        ApqListComponent
    ],
    exports: [
        ApqListComponent
    ]
})
export class ApqListModule {}