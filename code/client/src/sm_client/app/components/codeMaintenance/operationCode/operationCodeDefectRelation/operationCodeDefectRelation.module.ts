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
import { OperationCodeDefectRelationComponent } from "./operationCodeDefectRelation.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { operationCodeDefectRelationState } from ...;
import { DefectCodeFindFormModule } from "../../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      GridModule,
      DefectCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [OperationCodeDefectRelationComponent]
  })

class OperationCodeDefectRelationModule { }

export { OperationCodeDefectRelationModule };