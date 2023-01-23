import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { TmSetupEscalation } from "./tmSetupEscalation.component";
import { tmSetupEscalation } from "./tmSetupEscalation.state";
import { FormsModule } from "@angular/forms";
import { PersonnelIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        PersonnelIdFindFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                tmSetupEscalation
            ]
        }),
    ],
    declarations: [ TmSetupEscalation ]
})

export class TmSetupEscalationModule {};