// LINT_TAG CD81558E3963143D1DADA5B04006E0D5CFC0A46992E5B509F4419E7CF8DD2478
'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular"; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCodeQueryComponent } from "./operationCodeQuery.component";
import { operationCodeQueryState } from "./operationCodeQuery.state";

import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      TipAttributeDirectivesModule,
      GridModule,
      RouteCodeFindFormModule,
      OperationFindFormModule,
      ReassigneeFindFormModule,
      DxCheckBoxModule,
      UIRouterModule.forChild({
        states: [
            operationCodeQueryState
        ]
      }),
    ],
    declarations: [OperationCodeQueryComponent]
  })

class OperationCodeQueryModule { }

export { OperationCodeQueryModule };

