import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { CaListComponent } from "./caList.component";
import { caListState } from "./caList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
          states: [
            caListState
          ]
        }),
    ],
    declarations: [
        CaListComponent
    ],
    exports: [
      CaListComponent
    ]
})
export class CaListModule {}