import { NgModule } from "@angular/core";
import { RskNotificationTemplateComponent } from "./rskNotificationTemplate.component";
import { rskNotificationTemplateState } from "./rskNotificationTemplate.state";
import { GenericNotificationTemplateModule } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { UIRouterModule } from "@uirouter/angular";

@NgModule({
    imports: [
        GenericNotificationTemplateModule,
        UIRouterModule.forChild({
            states: [ rskNotificationTemplateState ]
        }),
    ],
    declarations: [ RskNotificationTemplateComponent ],
})
export class RskNotificationTemplateModule { }