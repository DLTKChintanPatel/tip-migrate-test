import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmJobToSkillQueryModule } from './tmJobToSkillQuery/tmJobToSkillQuery.module';
import { TmJobToSkillListModule } from './tmJobToSkillList/tmJobToSkillList.module';
import { TmJobToSkillRelationModule } from './tmJobToSkillRelation/tmJobToSkillRelation.module';
import { TmJobToSkill }  from './tmJobToSkill.component';
import { tmJobToSkillState } from './tmJobToSkill.state';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmJobToSkillState
      ]
    }),
    TmJobToSkillQueryModule,
    TmJobToSkillListModule,
    TmJobToSkillRelationModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmJobToSkill ],
  entryComponents: []
})
class TmJobToSkillModule { }

export { TmJobToSkillModule };
