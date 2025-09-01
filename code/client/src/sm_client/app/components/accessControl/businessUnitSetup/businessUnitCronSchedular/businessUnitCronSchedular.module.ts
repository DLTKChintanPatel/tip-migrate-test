

import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { BusinessUnitAutoSamplingModule } from "./businessUnitAutoSampling/businessUnitAutoSampling.module";
import { BusinessUnitCronSchedularComponent } from "./businessUnitCronSchedular.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { BusinessUnitDpmResultsModule } from "./BusinessUnitDpmResults/businessUnitDpmResults.module";
import { BusinessUnitRiRoutingsModule } from "./businessUnitRiRoutings/businessUnitRiRoutings.module";
import { BusinessUnitPoDetailModule } from "./businessUnitPoDetail/businessUnitPoDetail.module";
import { BusinessUnitLaborDataSyncModule } from "./businessUnitLaborDataSync/BusinessUnitLaborDataSync.module";
import { BusinessUnitLetterDistributionModule } from "./BusinessUnitLetterDistribution/businessUnitLetterDistribution.module";
import { BusinessUnitEmailIntegrationModule } from './businessUnitEmailIntegration/businessUnitEmailIntegration.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BusinessUnitAutoSamplingModule,
        BusinessUnitDpmResultsModule,
        BusinessUnitRiRoutingsModule,
        BusinessUnitSrMonthlyResultModule,
        BusinessUnitPoDetailModule,
        BusinessUnitLaborDataSyncModule,
        BusinessUnitEmailIntegrationModule,
        BusinessUnitLetterDistributionModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./businessUnitSrMonthlyResultModule').then(m => m.BusinessUnitAutoSamplingModule)
  }
])
        // BusinessUnitCronSchedularComponent removed - standalone components don't need wrapper modules
    ],
})

export class BusinessUnitCronSchedularModule {};