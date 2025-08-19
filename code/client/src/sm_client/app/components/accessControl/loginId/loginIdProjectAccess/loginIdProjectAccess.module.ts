import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { LoginIdProjectAccessComponent } from "./loginIdProjectAccess.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { loginIdProjectAccessState } from ...;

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
class LoginIdProjectAccessModule {};

export { LoginIdProjectAccessModule };