import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SecurityGroupListComponent } from "./securityGroupList.component";
import { securityGroupListState } from "./securityGroupList.state";
import { SecurityGroupFindFormModule } from "../../../common/findFormAngular/securityGroupFindForm/securityGroupFindForm.module";

@NgModule({
    declarations: [
        SecurityGroupListComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttributeDirectivesModule,
        SecurityGroupFindFormModule,
        UIRouterModule.forChild({
            states: [
                securityGroupListState
            ]
        }),
        SecurityGroupFindFormModule
    ]
})
class SecurityGroupListModule {};

export { SecurityGroupListModule };