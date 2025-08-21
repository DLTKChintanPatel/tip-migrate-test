import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChForceCodeUsageComponent } from "./chForceCodeUsage.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        // MIGRATION: UIRouterModule removed - using Angular Router
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ChForceCodeUsageComponent],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class ChForceCodeUsageModule {  }

export { ChForceCodeUsageModule };