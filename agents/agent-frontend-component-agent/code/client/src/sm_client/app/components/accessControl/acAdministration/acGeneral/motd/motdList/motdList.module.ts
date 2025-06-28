import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { MotdList } from "./motdList.component";
import { motdListState } from "./motdList.state";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxCheckBoxModule } from "devextreme-angular";


@NgModule({
    imports: [
        CommonModule,
        GridModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states: [
                motdListState
            ]
        })
    ],
    declarations: [ MotdList ]
})

export class MotdListModule {};