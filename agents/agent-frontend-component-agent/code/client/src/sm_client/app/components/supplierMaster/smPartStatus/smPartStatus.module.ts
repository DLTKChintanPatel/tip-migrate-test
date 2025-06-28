import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SmPartStatusComponent } from "./smPartStatus.component";
import { smPartStatusState } from "./smPartStatus.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        PartNumberFindFormModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
          states: [smPartStatusState]
        }),
    ],
    declarations: [SmPartStatusComponent],
    exports: []
})
export class SmPartStatusModule {}
