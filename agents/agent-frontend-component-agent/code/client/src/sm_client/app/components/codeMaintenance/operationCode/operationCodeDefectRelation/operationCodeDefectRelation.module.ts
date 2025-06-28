'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCodeDefectRelationComponent } from "./operationCodeDefectRelation.component";
import { operationCodeDefectRelationState } from "./operationCodeDefectRelation.state";
import { DefectCodeFindFormModule } from "../../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      GridModule,
      DefectCodeFindFormModule,
      UIRouterModule.forChild({
        states: [
            operationCodeDefectRelationState
        ]
      }),
    ],
    declarations: [OperationCodeDefectRelationComponent]
  })

class OperationCodeDefectRelationModule { }

export { OperationCodeDefectRelationModule };