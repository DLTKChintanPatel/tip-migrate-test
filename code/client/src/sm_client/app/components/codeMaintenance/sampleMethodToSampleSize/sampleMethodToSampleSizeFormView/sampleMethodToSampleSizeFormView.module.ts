import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { SampleMethodToSampleSizeFormView } from "./sampleMethodToSampleSizeFormView.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([])  // Modal component - no routing needed,
        SampleMethodToSampleSizeFormView
    ],
})
class SampleMethodToSampleSizeFormViewModule {  }

export { SampleMethodToSampleSizeFormViewModule };