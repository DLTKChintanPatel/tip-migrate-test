import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { cmVoidQueryState } from './cmVoidQuery.state';
import { CmVoidQuery } from './cmVoidQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { ChangeManagementFindFormModule } from "../../../common/findFormAngular/changeManagementFindForm/changeManagementFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PoNumberFindFormModule } from "../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    TipQaUiModule,
    PartNumberFindFormModule,
    PoNumberFindFormModule,
    ChangeManagementFindFormModule,
    UIRouterModule.forChild({
      states: [
        cmVoidQueryState
      ]
    }),
  ],
  declarations: [CmVoidQuery]
})
class CmVoidQueryModule { }

export { CmVoidQueryModule };
