import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ConfigurationInterfaceComponent } from "./configurationInterface.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { HostMappingModule } from "./hostMapping/hostMapping.module";
import { MaintenanceModule } from "./maintainence/maintainence.module";
import { OptionsModule } from "./options/options.module";
import { OverwriteSettingsModule } from "./overwriteSettings/overwriteSettings.module";
import { ScheduleModule } from './schedule/schedule.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ScheduleModule,
        OptionsModule,
        OverwriteSettingsModule,
        AgentLogModule,
        HostMappingModule,
        MaintenanceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./agentLogModule').then(m => m.ConfigurationInterfaceComponent),
    children: []
  }
]),
        ConfigurationInterfaceComponent
    ],
    exports: [
        ConfigurationInterfaceComponent
    ],
})
export class ConfigurationInterfaceModule {}