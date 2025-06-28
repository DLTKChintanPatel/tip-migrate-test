import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/ProjectFindForm/ProjectFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { LoginIdProgramCodeAccessComponent } from "./loginIdProgramCodeAccess.component";
import { loginIdProgramCodeAccessState } from "./loginIdProgramCodeAccess.state";

@NgModule({
    declarations: [
        LoginIdProgramCodeAccessComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        ProgramFindFormModule,
        UIRouterModule.forChild({
            states: [
                loginIdProgramCodeAccessState
            ]
        }),
    ]
})
class LoginIdProgramCodeAccessModule {};

export { LoginIdProgramCodeAccessModule };