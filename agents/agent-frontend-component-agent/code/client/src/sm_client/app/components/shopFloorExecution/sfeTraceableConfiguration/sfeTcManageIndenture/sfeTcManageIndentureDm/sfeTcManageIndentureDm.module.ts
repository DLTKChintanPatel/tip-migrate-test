import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { sfeTcManageIndentureDmState } from "./sfeTcManageIndentureDm.state";
import {GridModule} from "../../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
          states: [
              sfeTcManageIndentureDmState
          ]
        }),
    ],
})
export class SfeTcManageIndentureDmModule {}