import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { tmJobToSkillQueryState } from './tmJobToSkillQuery.state';
import { TmJobToSkillQuery } from './tmJobToSkillQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        tmJobToSkillQueryState
      ]
    }),
  ],
  declarations: [TmJobToSkillQuery]
})
class TmJobToSkillQueryModule { }

export { TmJobToSkillQueryModule };
