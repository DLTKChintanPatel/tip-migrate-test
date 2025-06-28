// LINT_TAG D39D0C47597D8EA0ED10A931148DEF2D3E2F0D64E5C3E195DEE98A801954689F
'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCodeListComponent } from "./operationCodeList.component";
import { operationCodeListState } from "./operationCodeList.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      GridModule,
      UIRouterModule.forChild({
        states: [
            operationCodeListState
        ]
      }),
    ],
    declarations: [OperationCodeListComponent]
  })

class OperationCodeListModule { }

export { OperationCodeListModule };

