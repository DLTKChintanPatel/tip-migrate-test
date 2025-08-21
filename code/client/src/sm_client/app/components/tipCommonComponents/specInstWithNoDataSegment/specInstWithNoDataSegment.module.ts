import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { SpecInstWithNoDataSegmentComponent  } from './specInstWithNoDataSegment.component';

@NgModule({
    imports: [BrowserModule, FormsModule, SpecInstWithNoDataSegmentComponent],
    exports: [SpecInstWithNoDataSegmentComponent],
})
export class SpecInstWithNoDataSegmentModule {};