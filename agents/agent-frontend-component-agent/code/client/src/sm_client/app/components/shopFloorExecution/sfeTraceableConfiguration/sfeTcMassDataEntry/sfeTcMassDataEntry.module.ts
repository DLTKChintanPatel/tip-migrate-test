import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { sfeTcMassDataEntryState } from "./sfeTcMassDataEntry.state";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        TipUiSortableModule,
        TipQaUiModule,
        UIRouterModule.forChild({
          states: [
            sfeTcMassDataEntryState
          ]
        }),
    ],
})
export class SfeTcMassDataEntryModule {}