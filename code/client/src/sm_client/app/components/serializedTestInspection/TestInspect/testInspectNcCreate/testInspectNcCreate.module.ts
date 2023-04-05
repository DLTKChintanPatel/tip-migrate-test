import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { testInspectionNcCreateState } from "./testInspectNcCreate.state";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        BrowserModule,
        UIRouterModule.forChild({
          states: [
            testInspectionNcCreateState
          ]
        }),
    ],
})
export class TestInspectionNcCreateModule {}