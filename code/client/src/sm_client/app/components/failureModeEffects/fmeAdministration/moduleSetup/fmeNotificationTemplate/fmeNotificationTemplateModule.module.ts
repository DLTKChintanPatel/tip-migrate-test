import { NgModule } from "@angular/core";
import { GenericNotificationTemplateModule } from "../../../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { UIRouterModule } from "@uirouter/angular";
import { fmeNotificationTemplateState } from "./fmeNotificationTemplate.state";
import { FmeNotificationTemplateComponent } from "./fmeNotificationTemplate.component";

@NgModule({
    imports: [
        GenericNotificationTemplateModule,
        UIRouterModule.forChild({
            states: [ fmeNotificationTemplateState ]
        }),
    ],
    declarations: [ FmeNotificationTemplateComponent ],
})
export class FmeNotificationTemplateModule { }