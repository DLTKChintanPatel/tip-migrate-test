import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gridViewState } from "./gridView.state";
import { GridView } from "./gridView.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";


@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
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