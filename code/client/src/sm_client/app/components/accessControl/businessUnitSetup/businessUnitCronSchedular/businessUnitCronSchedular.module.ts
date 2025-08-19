


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { BusinessUnitSrMonthlyResultModule } from "./businessUnitSrMonthlyResult/businessUnitSrMonthlyResult.module";
import { BusienssUnitAutoSamplingModule } from "./businessUnitAutoSampling/businessUnitAutoSampling.module";
import { BusinessUnitCronSchedularComponent } from "./businessUnitCronSchedular.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { businessUnitCronSchedularState } from ...;
import { BusinessUnitDpmResultsModule } from "./BusinessUnitDpmResults/businessUnitDpmResults.module";
import { BusinessUnitRiRoutingsModule } from "./businessUnitRiRoutings/businessUnitRiRoutings.module";
import { BusinessUnitPoDetailModule } from "./businessUnitPoDetail/businessUnitPoDetail.module";
import { BusinessUnitLaborDataSyncModule } from "./businessUnitLaborDataSync/BusinessUnitLaborDataSync.module";
import { BusinessUnitLetterDistributionModule } from "./BusinessUnitLetterDistribution/businessUnitLetterDistribution.module";
import { BusinessUnitEmailIntegrationModule } from "./businessUnitEmailIntegration/businessUnitEmailIntegration.module";




@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BusienssUnitAutoSamplingModule,
        BusinessUnitDpmResultsModule,
        BusinessUnitRiRoutingsModule,
        BusinessUnitSrMonthlyResultModule,
        BusinessUnitPoDetailModule,
        BusinessUnitLaborDataSyncModule,
        BusinessUnitEmailIntegrationModule,
        BusinessUnitLetterDistributionModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ BusinessUnitCronSchedularComponent ],
 
})

export class BusinessUnitCronSchedularModule {};