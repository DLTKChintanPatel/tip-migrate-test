import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { rskVoidQueryState } from './rskVoidQuery.state';
import { RskVoidQuery } from './rskVoidQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipQaUiModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    PartNumberFindFormModule,
    UIRouterModule.forChild({
      states: [
        rskVoidQueryState
      ]
    }),
  ],
  declarations: [RskVoidQuery]
})
class RskVoidQueryModule { }

export { RskVoidQueryModule };
