import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { TcmHostInventoryList } from "./tcmHostInventoryList.component";
import { tcmHostInventoryListState } from "./tcmHostInventoryList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
            states: [
                tcmHostInventoryListState
            ]
        })
    ],
    declarations: [ TcmHostInventoryList ]
})

export class TcmHostInventoryListModule {};