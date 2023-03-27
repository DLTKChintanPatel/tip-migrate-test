import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SfeTestInspectListComponent } from "./sfeTestInspectList.component";
import { sfeTestInspectListState } from "./sfeTestInspectList.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        GridModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
            states: [
                sfeTestInspectListState
            ]
          }),
    ],
    declarations: [SfeTestInspectListComponent],
})

export class SfeTestInspectListModule {};