

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { PoNumberFindFormModule } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { SourceListComponent } from "./sourceList.component";
import { sourceListState } from "./sourceList.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        PoNumberFindFormModule,
        TipPivotGridModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
            states: [
                sourceListState
            ]
        }),
    ],
    declarations: [ SourceListComponent ]
})

export class SourceListModule {};