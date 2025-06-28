import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { dmVoidDocumentQueryState } from './dmVoidDocumentQuery.state';
import { DmVoidDocumentQuery } from './dmVoidDocumentQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

import { ReassigneeFindFormModule } from '../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { DepartmentFindFormModule } from '../../../common/findFormAngular/departmentFindForm/departmentFindForm.module';
import { DmNumberFindFormModule } from '../../../common/findFormAngular/dmNumberFindForm/dmNumberFindForm.module';
import { DmCategoryFindFormModule } from '../../../common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    ReassigneeFindFormModule,
    DepartmentFindFormModule,
    DmNumberFindFormModule,
    DmCategoryFindFormModule,
    LoginIdFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        dmVoidDocumentQueryState
      ]
    }),
  ],
  declarations: [DmVoidDocumentQuery]
})
class DmVoidDocumentQueryModule { }

export { DmVoidDocumentQueryModule };
