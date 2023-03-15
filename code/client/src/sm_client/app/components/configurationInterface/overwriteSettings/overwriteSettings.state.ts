import { Ng2StateDeclaration } from "@uirouter/angular";
import { OverwriteSettingsComponent } from "./overwriteSettings.component";

export const overwriteSettingsState : Ng2StateDeclaration = {
    name: 'app.configurationinterface.overwritesettings',
    url: '/overwritesettings ',
    component: OverwriteSettingsComponent,
    params:   {
        "listData":        null,
        "agentData":       null,
        "currentBuRecord": null
    },
}

