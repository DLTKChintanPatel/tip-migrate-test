// LINT_TAG D39D0C47597D8EA0ED10A931148DEF2D3E2F0D64E5C3E195DEE98A801954689F
'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCodeListComponent } from "./operationCodeList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { operationCodeListState } from ...;

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [OperationCodeListComponent]
  })

class OperationCodeListModule { }

export { OperationCodeListModule };

