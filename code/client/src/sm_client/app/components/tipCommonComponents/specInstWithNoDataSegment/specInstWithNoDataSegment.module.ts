import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { SpecInstWithNoDataSegmentComponent } from "./specInstWithNoDataSegment.component";

@NgModule({
    imports: [FormsModule],
    declarations: [SpecInstWithNoDataSegmentComponent],
    exports: [SpecInstWithNoDataSegmentComponent]
})
export class SpecInstWithNoDataSegmentModule {};