import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { SecurityGroupListComponent } from "./securityGroupList.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SecurityGroupFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/securityGroupFindForm/securityGroupFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttributeDirectivesModule,
        SecurityGroupFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SecurityGroupListComponent
    ],
})
class SecurityGroupListModule {};

export { SecurityGroupListModule };