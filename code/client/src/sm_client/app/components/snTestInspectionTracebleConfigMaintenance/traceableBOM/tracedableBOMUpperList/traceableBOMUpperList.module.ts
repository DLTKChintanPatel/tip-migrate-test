import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TraceableBOMUpperList } from "./traceableBOMUpperList.component";
import { traceableBOMUpperListState } from "./traceableBOMUpperList.state";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                traceableBOMUpperListState
            ]
        }),
    ],
    declarations: [TraceableBOMUpperList]
})

class TraceableBOMUpperListModule {};

export { TraceableBOMUpperListModule };