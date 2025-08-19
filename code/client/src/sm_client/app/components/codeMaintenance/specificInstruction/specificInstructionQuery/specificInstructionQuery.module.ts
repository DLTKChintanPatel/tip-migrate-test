 // LINT_TAG 5F0A4AD5B563E2D00259A84386FBD3E573CF351EA3721AFD6DEDDE2C918F83B4
'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { SpecificInstructionQueryComponent } from "./specificInstructionQuery.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { specificInstructionQueryState } from ...;
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { SpecificInstructionModule } from "../specificInstruction.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      //child modules
      DxCheckBoxModule,
      FindFormModule,
      PartNumberFindFormModule,
      OperationFindFormModule,
      WorkOrderFindFormModule,
      RouteCodeFindFormModule,
      TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SpecificInstructionQueryComponent],
    exports:[
      SpecificInstructionQueryComponent
    ]
  })

class SpecificInstructionQueryModule { }

export { SpecificInstructionQueryModule };