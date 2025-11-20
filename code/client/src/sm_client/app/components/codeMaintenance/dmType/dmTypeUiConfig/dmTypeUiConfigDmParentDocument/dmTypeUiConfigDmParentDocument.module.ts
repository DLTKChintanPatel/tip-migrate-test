import { NgModule } from "@angular/core";
// MIGRATION: This module is no longer needed as routing is handled in parent dmTypeUiConfig.route.ts
// The DmParentDocumentComponent is loaded directly from documentManagement module

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { RouterModule } from "@angular/router";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild([])  // Routes now defined in parent dmTypeUiConfig.route.ts
  ],
  declarations: [],
})
export class DmTypeUiConfigDmParentDocumentModule {}
