import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { SpecInstWithDataSegmentsComponent } from "../specInstWithDataSegments/specInstWithDataSegments.component";
import { SpecInstWithDataSegmentsModule } from "../specInstWithDataSegments/specInstWithDataSegments.module";
import { SpecInstWithNoDataSegmentComponent } from "../specInstWithNoDataSegment/specInstWithNoDataSegment.component";
import { SpecInstWithNoDataSegmentModule } from "../specInstWithNoDataSegment/specInstWithNoDataSegment.module";
import { SpecInstComponent  } from './specInstComponent.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        SpecInstWithNoDataSegmentModule,
        SpecInstWithDataSegmentsModule,
        SpecInstComponent  // Standalone component imported instead of declared
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [SpecInstComponent],
})
export class SpecInstComponentModule {}