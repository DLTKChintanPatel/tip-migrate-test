import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SampleMethodToSampleSizeFormView } from "./sampleMethodToSampleSizeFormView.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { sampleMethodToSampleSizeFormViewState } from ...;

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SampleMethodToSampleSizeFormView]
})
class SampleMethodToSampleSizeFormViewModule {  }

export { SampleMethodToSampleSizeFormViewModule };