import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/ProjectFindForm/ProjectFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { LoginIdProgramCodeAccessComponent } from "./loginIdProgramCodeAccess.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { loginIdProgramCodeAccessState } from ...;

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
class LoginIdProgramCodeAccessModule {};

export { LoginIdProgramCodeAccessModule };