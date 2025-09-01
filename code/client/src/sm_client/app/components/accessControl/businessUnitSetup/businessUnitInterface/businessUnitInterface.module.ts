import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { BusinessUnitDeltekInterfaceModule } from "./businessUnitDeltekInterface/businessUnitDeltekInterface.module";
import { BusinessUnitGeneralInterfaceModule } from "./businessUnitGeneralInterface/businessUnitGeneralInterface.module";
import { BusinessUnitInterfaceComponent } from "./businessUnitInterface.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { BusinessUnitOracleInterfaceModule } from "./businessUnitOracleInterface/businessUnitOracleInterface.module";
import { BusinessUnitOutboundInterfaceModule } from './businessUnitOutboundInterface/businessUnitOutboundInterface.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        BusinessUnitAutomationInterfaceModule,
        BusinessUnitDeltekInterfaceModule,
        BusinessUnitGeneralInterfaceModule,
        BusinessUnitOracleInterfaceModule,
        BusinessUnitOutboundInterfaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./businessUnitAutomationInterfaceModule').then(m => m.BusinessUnitDeltekInterfaceModule),
    children: []
  }
]),
        BusinessUnitInterfaceComponent
    ],
})
export class BusinessUnitInterfaceModule {};