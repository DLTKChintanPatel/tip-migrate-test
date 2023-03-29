import { NgModule } from "@angular/core";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { gtProcessListState } from "./gtProcessList.state";
import { UIRouterModule } from "@uirouter/angular";
import { GtProcessListComponent } from "./gtProcessList.component";

@NgModule ({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        QueryBuilderModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                gtProcessListState
            ],
        }),
    ],
    declarations: [GtProcessListComponent]
})

export class GtProcessListModule {  }
