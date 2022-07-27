import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmCategoryQueryState } from './dmCategoryQuery.state';
import { DmCategoryQuery } from './dmCategoryQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        dmCategoryQueryState
      ]
    }),
  ],
  declarations: [DmCategoryQuery]
})
class DmCategoryQueryModule { }

export { DmCategoryQueryModule };
