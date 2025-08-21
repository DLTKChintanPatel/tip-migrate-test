import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { SampleMethodToSampleSize } from "./sampleMethodToSampleSize.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SampleMethodToSampleSizeFormViewModule } from "./sampleMethodToSampleSizeFormView/sampleMethodToSampleSizeFormView.module";
import { SampleMethodToSampleSizeListModule } from "./sampleMethodToSampleSizeList/sampleMethodToSampleSizeList.module";
import { SampleMethodToSampleSizeQueryModule } from './sampleMethodToSampleSizeQuery/sampleMethodToSampleSizeQuery.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        SampleMethodToSampleSizeQueryModule,SampleMethodToSampleSizeListModule,
        SampleMethodToSampleSizeFormViewModule],
    declarations: [SampleMethodToSampleSize],
})

class SampleMethodToSampleSizeModule {  }

export { SampleMethodToSampleSizeModule };