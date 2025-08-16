import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { tmSkillLevelQueryState } from './tmSkillLevelQuery.state';
import { TmSkillLevelQuery } from './tmSkillLevelQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        tmSkillLevelQueryState
      ]
    }),
  ],
  declarations: [TmSkillLevelQuery]
})
class TmSkillLevelQueryModule { }

export { TmSkillLevelQueryModule };
