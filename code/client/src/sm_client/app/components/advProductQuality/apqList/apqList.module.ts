import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { ApqListComponent } from "./apqList.component";
import { apqListState } from "./apqList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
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