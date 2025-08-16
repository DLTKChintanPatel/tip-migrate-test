import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { BusinessUnitIntegrationComponent } from "./businessUnitIntegration.component";
import { businessUnitIntegrationState } from "./businessUnitIntegration.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        LoginIdFindFormModule,
        SkillLevelFindFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                businessUnitIntegrationState
            ]
        }),
    ],
    declarations: [ BusinessUnitIntegrationComponent ]
})

export class BusinessUnitIntegrationModule {};