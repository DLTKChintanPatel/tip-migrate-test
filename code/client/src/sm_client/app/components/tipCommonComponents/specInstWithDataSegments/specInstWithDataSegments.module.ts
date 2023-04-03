import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { SpecInstWithDataSegmentsComponent } from "./specInstWithDataSegments.component";

@NgModule({
    imports: [
        BrowserModule, 
        FormsModule,
        GridModule,
        TipQaUiModule
    ],
    declarations: [SpecInstWithDataSegmentsComponent],
    exports: [SpecInstWithDataSegmentsComponent]

})
export class SpecInstWithDataSegmentsModule {};