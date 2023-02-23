import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FmeReportsModule } from "./fmeReports/fmeReports.module";
import { UIRouterModule } from "@uirouter/angular";
import { failureModeEffectsState } from "./failureModeEffects.state";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAttributeDirectivesModule } from "../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { FormsModule } from "@angular/forms";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { FailureModeEffectsComponent } from "./failureModeEffects.component";
import { FmeListModule } from "./fmeList/fmeList.module";
import { FmeIdentificationModule } from "./fmeIdentification/fmeIdentification.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        FmeReportsModule,
        UIRouterModule.forChild({
            states: [failureModeEffectsState]
        }),
        TipInfoDrilldownModule,
        GridModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        FmeListModule,
        FmeIdentificationModule,
    ],
    declarations: [FailureModeEffectsComponent],
})

class FailureModeEffectsModule {};
export { FailureModeEffectsModule };