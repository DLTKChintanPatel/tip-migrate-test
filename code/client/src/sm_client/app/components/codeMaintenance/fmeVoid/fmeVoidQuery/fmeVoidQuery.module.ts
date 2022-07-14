import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeVoidQueryState } from './fmeVoidQuery.state';
import { FmeVoidQuery } from './fmeVoidQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    TipQaUiModule,
    UIRouterModule.forChild({
      states: [
        fmeVoidQueryState
      ]
    }),
  ],
  declarations: [FmeVoidQuery]
})
class FmeVoidQueryModule { }

export { FmeVoidQueryModule };
