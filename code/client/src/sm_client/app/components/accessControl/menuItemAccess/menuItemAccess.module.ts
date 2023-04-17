import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { MenuItemAccess }  from './menuItemAccess.component';
import { menuItemAccessState } from './menuItemAccess.state';
import { FormsModule } from "@angular/forms";
import { SecurityGroupListModule } from './securityGroupList/securityGroupList.module';
import { MenuItemAccessDetailsModule } from "../menuItemAccess/menuItemAccessDetails/menuItemAccessDetails.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    SecurityGroupListModule,
    MenuItemAccessDetailsModule,
    UIRouterModule.forChild({
      states: [
        menuItemAccessState
      ]
    }),
  ],
  declarations: [ MenuItemAccess ],
  entryComponents: []
})
class MenuItemAccessModule { }

export { MenuItemAccessModule };
