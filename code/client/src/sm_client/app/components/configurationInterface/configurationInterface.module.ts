import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { ConfigurationInterfaceComponent } from "./configurationInterface.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { configurationInterfaceState } from ...;
import { HostMappingModule } from "./hostMapping/hostMapping.module";
import { MaintainenceModule } from "./maintainence/maintainence.module";
import { OptionsModule } from "./options/options.module";
import { OverwriteSettingsModule } from "./overwriteSettings/overwriteSettings.module";
import { ScheduleModule } from "./schedule/schedule.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ScheduleModule,
        OptionsModule,
        OverwriteSettingsModule,
        AgentLogModule,
        HostMappingModule,
        MaintainenceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        ConfigurationInterfaceComponent
    ],
    exports: [
        ConfigurationInterfaceComponent
    ]
})
export class ConfigurationInterfaceModule {}