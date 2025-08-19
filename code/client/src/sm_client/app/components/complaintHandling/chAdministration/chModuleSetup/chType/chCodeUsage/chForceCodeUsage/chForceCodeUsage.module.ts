import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChForceCodeUsageComponent } from "./chForceCodeUsage.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { chForceCodeUsageState } from ...;

@NgModule({
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        UIRouterModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ChForceCodeUsageComponent]
})

class ChForceCodeUsageModule {  }

export { ChForceCodeUsageModule };