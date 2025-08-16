import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { SpecInstWithDataSegmentsComponent } from "../specInstWithDataSegments/specInstWithDataSegments.component";
import { SpecInstWithDataSegmentsModule } from "../specInstWithDataSegments/specInstWithDataSegments.module";
import { SpecInstWithNoDataSegmentComponent } from "../specInstWithNoDataSegment/specInstWithNoDataSegment.component";
import { SpecInstWithNoDataSegmentModule } from "../specInstWithNoDataSegment/specInstWithNoDataSegment.module";
import { SpecInstComponent } from "./specInstComponent.component";

@NgModule({
    imports:[FormsModule,
        SpecInstWithNoDataSegmentModule,
        SpecInstWithDataSegmentsModule
    ],
    declarations: [SpecInstComponent],
    exports: [SpecInstComponent]

    
})
export class SpecInstComponentModule {}