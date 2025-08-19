import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { BusinessUnitAutomationInterfaceComponent } from "./businessUnitAutomationInterface.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { businessUnitAutomationInterfaceState } from ...;



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [BusinessUnitAutomationInterfaceComponent]
    
})
export class BusinessUnitAutomationInterfaceModule {};