import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { caVoidQueryState } from './caVoidQuery.state';
import { CaVoidQuery } from './caVoidQuery.component';
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipQaUiModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        caVoidQueryState
      ]
    }),
  ],
  declarations: [CaVoidQuery]
})
class CaVoidQueryModule { }

export { CaVoidQueryModule };
