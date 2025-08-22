import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { LoginIdProjectAccessComponent } from "./loginIdProjectAccess.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        ProjectFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        LoginIdProjectAccessComponent
    ],
})
class LoginIdProjectAccessModule {};

export { LoginIdProjectAccessModule };