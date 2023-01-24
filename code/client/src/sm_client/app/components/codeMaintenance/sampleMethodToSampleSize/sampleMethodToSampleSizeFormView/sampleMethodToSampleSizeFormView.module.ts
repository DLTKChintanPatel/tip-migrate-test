import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SampleMethodToSampleSizeFormView } from "./sampleMethodToSampleSizeFormView.component";
import { sampleMethodToSampleSizeFormViewState } from "./sampleMethodToSampleSizeFormView.state";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                sampleMethodToSampleSizeFormViewState
            ]
        }),
    ],
    declarations: [SampleMethodToSampleSizeFormView]
})
class SampleMethodToSampleSizeFormViewModule {  }

export { SampleMethodToSampleSizeFormViewModule };