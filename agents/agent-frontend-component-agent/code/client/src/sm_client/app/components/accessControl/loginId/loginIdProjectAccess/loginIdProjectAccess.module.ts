import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { LoginIdProjectAccessComponent } from "./loginIdProjectAccess.component";
import { loginIdProjectAccessState } from "./loginIdProjectAccess.state";

@NgModule({
    declarations: [
        LoginIdProjectAccessComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        ProjectFindFormModule,
        UIRouterModule.forChild({
            states: [
                loginIdProjectAccessState
            ]
        }),
    ]
})
class LoginIdProjectAccessModule {};

export { LoginIdProjectAccessModule };