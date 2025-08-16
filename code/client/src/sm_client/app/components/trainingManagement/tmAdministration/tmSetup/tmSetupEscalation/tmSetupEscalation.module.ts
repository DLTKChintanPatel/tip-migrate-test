import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { TmSetupEscalation } from "./tmSetupEscalation.component";
import { tmSetupEscalation } from "./tmSetupEscalation.state";
import { FormsModule } from "@angular/forms";
import { PersonnelIdFindFormModule } from "../../../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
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