import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gridViewState } from "./gridView.state";
import { GridView } from "./gridView.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gridViewState
            ]
        }),
        GridModule,
        FormsModule,
        RouteCodeFindFormModule
    ],
    declarations: [ GridView ]
})

export class GridViewModule {};