import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { sfeTcManageIndentureTiState } from "./sfeTcManageIndentureTi.state";
import {GridModule} from "../../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
          states: [
              sfeTcManageIndentureTiState
          ]
        }),
    ],
})
export class SfeTcManageIndentureTiModule {}