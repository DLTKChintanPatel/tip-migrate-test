import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { SpecInstWithDataSegmentsComponent } from "./specInstWithDataSegments.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipQaUiModule,
        TipAttributeDirectivesModule
    ],
    declarations: [SpecInstWithDataSegmentsComponent],
    exports: [SpecInstWithDataSegmentsComponent],})
export class SpecInstWithDataSegmentsModule {};