import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SampleMethodToSampleSizeList } from "./sampleMethodToSampleSizeList.component";
import { sampleMethodToSampleSizeListState } from "./sampleMethodToSampleSizeList.state";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                sampleMethodToSampleSizeListState
            ]
        }),
    ],
    declarations: [SampleMethodToSampleSizeList]
})

class SampleMethodToSampleSizeListModule {  }

export { SampleMethodToSampleSizeListModule };