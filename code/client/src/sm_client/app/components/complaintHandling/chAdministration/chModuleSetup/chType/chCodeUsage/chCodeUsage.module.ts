import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ChCodeUsageComponent } from "./chCodeUsage.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ChForceCodeUsageModule } from "./chForceCodeUsage/chForceCodeUsage.module";
// MIGRATION: Problematic import commented out
// import { ChGeneralCodeUsageModule } from './chCodeUsage.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ChForceCodeUsageModule
        // ChGeneralCodeUsageModule
    ],
    declarations: [ChCodeUsageComponent],
})
export class ChCodeUsageModule {}