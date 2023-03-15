


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { NotificationTemplateFindFormModule } from "../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { OptionsComponent } from "./options.component";
import { optionsState } from "./options.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormModule,
        UIRouterModule.forChild({
            states: [
                optionsState
            ]
        }),
    ],
    declarations: [ OptionsComponent ]
})

export class OptionsModule {};