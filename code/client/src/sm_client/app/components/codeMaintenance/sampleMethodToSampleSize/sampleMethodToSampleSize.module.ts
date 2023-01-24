import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SampleMethodToSampleSize } from "./sampleMethodToSampleSize.component";
import { sampleMethodToSampleSizeState } from "./sampleMethodToSampleSize.state";
import { SampleMethodToSampleSizeFormViewModule } from "./sampleMethodToSampleSizeFormView/sampleMethodToSampleSizeFormView.module";
import { SampleMethodToSampleSizeListModule } from "./sampleMethodToSampleSizeList/sampleMethodToSampleSizeList.module";
import { SampleMethodToSampleSizeQueryModule } from "./sampleMethodToSampleSizeQuery/sampleMethodToSampleSizeQuery.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                sampleMethodToSampleSizeState
            ]
        }),
        SampleMethodToSampleSizeQueryModule,
        SampleMethodToSampleSizeListModule,
        SampleMethodToSampleSizeFormViewModule,
    ],
    declarations: [SampleMethodToSampleSize]
})

class SampleMethodToSampleSizeModule {  }

export { SampleMethodToSampleSizeModule };