import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { SpecInstWithNoDataSegmentComponent  } from './specInstWithNoDataSegment.component';

@NgModule({
    imports: [CommonModule, FormsModule],
    declarations: [SpecInstWithNoDataSegmentComponent],
    exports: [SpecInstWithNoDataSegmentComponent],
})
export class SpecInstWithNoDataSegmentModule {};