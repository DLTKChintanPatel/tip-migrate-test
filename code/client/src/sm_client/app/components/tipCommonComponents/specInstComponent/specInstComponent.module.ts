import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { SpecInstWithDataSegmentsComponent } from "../specInstWithDataSegments/specInstWithDataSegments.component";
import { SpecInstWithDataSegmentsModule } from "../specInstWithDataSegments/specInstWithDataSegments.module";
import { SpecInstWithNoDataSegmentComponent } from "../specInstWithNoDataSegment/specInstWithNoDataSegment.component";
import { SpecInstWithNoDataSegmentModule } from "../specInstWithNoDataSegment/specInstWithNoDataSegment.module";
import { SpecInstComponent } from "./specInstComponent.component";

@NgModule({
    imports:[
        BrowserModule, 
        FormsModule,
        SpecInstWithNoDataSegmentModule,
        SpecInstWithDataSegmentsModule
    ],
    declarations: [SpecInstComponent],
    exports: [SpecInstComponent],
    entryComponents: [SpecInstWithNoDataSegmentComponent, SpecInstWithDataSegmentsComponent]

    
})
export class SpecInstComponentModule {}