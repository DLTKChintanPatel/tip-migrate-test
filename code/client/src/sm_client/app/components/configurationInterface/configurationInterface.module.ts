import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { ConfigurationInterfaceComponent } from "./configurationInterface.component";
import { configurationInterfaceState } from "./configurationInterface.state";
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
        UIRouterModule.forChild({
          states: [
            configurationInterfaceState
          ]
        }),
    ],
    declarations: [
        ConfigurationInterfaceComponent
    ],
    exports: [
        ConfigurationInterfaceComponent
    ]
})
export class ConfigurationInterfaceModule {}