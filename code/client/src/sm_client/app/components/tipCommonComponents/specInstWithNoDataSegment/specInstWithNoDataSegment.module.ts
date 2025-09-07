import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { SpecInstWithNoDataSegmentComponent  } from './specInstWithNoDataSegment.component';

@NgModule({
    imports: [
        CommonModule, 
        FormsModule,
        SpecInstWithNoDataSegmentComponent  // Standalone component imported instead of declared
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [SpecInstWithNoDataSegmentComponent],
})
export class SpecInstWithNoDataSegmentModule {};