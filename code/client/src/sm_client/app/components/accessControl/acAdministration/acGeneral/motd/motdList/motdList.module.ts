import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { MotdList } from "./motdList.component";
import { motdListState } from "./motdList.state";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                motdListState
            ]
        })
    ],
    declarations: [ MotdList ]
})

export class MotdListModule {};