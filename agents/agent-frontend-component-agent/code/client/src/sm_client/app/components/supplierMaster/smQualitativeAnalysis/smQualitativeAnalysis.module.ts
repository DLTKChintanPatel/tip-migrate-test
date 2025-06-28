import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SmQualitativeAnalysisComponent } from "./smQualitativeAnalysis.component";
import { smQualitativeAnalysisState } from "./smQualitativeAnalysis.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
          states: [smQualitativeAnalysisState]
        }),
    ],
    declarations: [SmQualitativeAnalysisComponent],
    exports: []
})
export class SmQualitativeAnalysisModule {}
