import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { sfeTcManageIndentureIpState } from "./sfeTcManageIndentureIp.state";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
          states: [
              sfeTcManageIndentureIpState
          ]
        }),
    ],
})
export class SfeTcManageIndentureIpModule {}