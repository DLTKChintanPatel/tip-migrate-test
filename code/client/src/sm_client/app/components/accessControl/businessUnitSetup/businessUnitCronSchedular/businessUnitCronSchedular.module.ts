


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitSrMonthlyResultModule } from "./businessUnitSrMonthlyResult/businessUnitSrMonthlyResult.module";
import { BusienssUnitAutoSamplingModule } from "./businessUnitAutoSampling/businessUnitAutoSampling.module";
import { BusinessUnitCronSchedularComponent } from "./businessUnitCronSchedular.component";
import { businessUnitCronSchedularState } from "./businessUnitCronSchedular.state";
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
        UIRouterModule.forChild({
            states: [
                businessUnitCronSchedularState
            ]
        }),
    ],
    declarations: [ BusinessUnitCronSchedularComponent ],
 
})

export class BusinessUnitCronSchedularModule {};