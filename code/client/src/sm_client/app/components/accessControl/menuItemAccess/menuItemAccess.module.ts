import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { MenuItemAccess }  from './menuItemAccess.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { menuItemAccessState } from ...;
import { FormsModule } from "@angular/forms";
import { SecurityGroupListModule } from './securityGroupList/securityGroupList.module';
import { MenuItemAccessDetailsModule } from "../menuItemAccess/menuItemAccessDetails/menuItemAccessDetails.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    SecurityGroupListModule,
    MenuItemAccessDetailsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ MenuItemAccess ],
  
})
class MenuItemAccessModule { }

export { MenuItemAccessModule };
