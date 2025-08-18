import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { ChCodeUsageComponent } from "./chCodeUsage.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { chCodeUsageState } from ...;
import { ChForceCodeUsageModule } from "./chForceCodeUsage/chForceCodeUsage.module";
import { ChGeneralCodeUsageModule } from "./chGeneralCodeUsage/chGeneralCodeUsage.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ChForceCodeUsageModule,
        ChGeneralCodeUsageModule,
    ],
    declarations: [ChCodeUsageComponent]
})

class ChCodeUsageModule {  }

export { ChCodeUsageModule };