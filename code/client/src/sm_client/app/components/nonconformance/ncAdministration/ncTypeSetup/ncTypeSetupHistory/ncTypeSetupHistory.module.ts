import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupHistory }  from './ncTypeSetupHistory.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupHistoryState } from ...;
import { GenericHistoryModule } from "src/sm_client/app/components/tipTypeParameterComponents/genericHistory/genericHistory.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GenericHistoryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ NcTypeSetupHistory ],
  
})
class NcTypeSetupHistoryModule { }

export { NcTypeSetupHistoryModule };
