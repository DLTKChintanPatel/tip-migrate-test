import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { chLetterTypeListState } from "./chLetterTypeList.state";
import { ChLetterTypeList } from "./chLetterTypeList.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                chLetterTypeListState
            ]
        })
    ],
    declarations: [ ChLetterTypeList ]
})

export class ChLetterTypeListModule {};