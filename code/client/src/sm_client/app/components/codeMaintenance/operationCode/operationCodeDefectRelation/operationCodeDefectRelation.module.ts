'use strict';
import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCodeDefectRelationComponent } from "./operationCodeDefectRelation.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DefectCodeFindFormModule } from '../../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module';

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
    declarations: [OperationCodeDefectRelationComponent],})

class OperationCodeDefectRelationModule { }

export { OperationCodeDefectRelationModule };