import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SampleMethodToSampleSizeList } from "./sampleMethodToSampleSizeList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { sampleMethodToSampleSizeListState } from ...;

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SampleMethodToSampleSizeList]
})

class SampleMethodToSampleSizeListModule {  }

export { SampleMethodToSampleSizeListModule };