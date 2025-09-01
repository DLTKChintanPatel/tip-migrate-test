// LINT_TAG 2C5E3FDEAE179619E51163A9A3AEED63B3FE122257A934EF5822C7E8F4EA23B5

import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AcSecurityGroupLoginIdModule } from "./acSecurityGroupLoginId/acSecurityGroupLoginId.module";
import { AcSecurityGroupQueryModule } from "./acSecurityGroupQuery/acSecurityGroupQuery.module";
import { AcSecurityGroupRskTypeRelModule } from "./acSecurityGroupRskTypeRel/acSecurityGroupRskTypeRel.module";
import { AcSecurityGroupSecurityViewModule } from "./acSecurityGroupSecurityView/acSecurityGroupSecurityView.module";
import { AcSecurityGroupSprTypeRelModule } from "./acSecurityGroupSprTypeRel/acSecurityGroupSprTypeRel.module";
import { AcSecurityGroupListModule } from "./acSecurityGroupList/acSecurityGroupList.module";
import { AcSecurityGroupAmTypeRelModule } from "./acSecurityGroupAmTypeRel/acSecurityGroupAmTypeRel.module";
import { AcSecurityGroupApprovalRelModule } from "./acSecurityGroupApprovalRel/acSecurityGroupApprovalRel.module";
import { AcSecurityGroupApqTypeRelModule } from "./acSecurityGroupApqTypeRel/acSecurityGroupApqTypeRel.module";
import { AcSecurityGroupCaTypeRelModule } from "./acSecurityGroupCaTypeRel/acSecurityGroupCaTypeRel.module";
import { AcSecurityGroupChTypeRelModule } from "./acSecurityGroupChTypeRel/acSecurityGroupChTypeRel.module";
import { AcSecurityGroupCmTypeRelModule } from "./acSecurityGroupCmTypeRel/acSecurityGroupCmTypeRel.module";
import { AcSecurityGroupDispCdRelModule } from "./acSecurityGroupDispCdRel/acSecurityGroupDispCdRel.module";
import { AcSecurityGroupDmTypeRelModule } from "./acSecurityGroupDmTypeRel/acSecurityGroupDmTypeRel.module";
import { AcSecurityGroupFmETypeRelModule } from "./acSecurityGroupFmETypeRel/acSecurityGroupFmETypeRel.module";
import { AcSecurityGroupGtTypeRelModule } from "./acSecurityGroupGtTypeRel/acSecurityGroupGtTypeRel.module";
import { AcSecurityGroupNcTypeRelModule } from "./acSecurityGroupNcTypeRel/acSecurityGroupNcTypeRel.module";
import { ItemMasterUiConfigModule } from './itemMasterUiConfig/itemMasterUiConfig.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        FindFormModule,
        AcSecurityGroupLoginIdModule,
        AcSecurityGroupSprTypeRelModule,
        AcSecurityGroupSecurityViewModule,
        AcSecurityGroupRskTypeRelModule,
        AcSecurityGroupQueryModule,
        AcSecurityGroupListModule,
        AcSecurityGroupAmTypeRelModule,
        AcSecurityGroupApprovalRelModule,
        AcSecurityGroupApqTypeRelModule,
        AcSecurityGroupCaTypeRelModule,
        AcSecurityGroupChTypeRelModule,
        AcSecurityGroupCmTypeRelModule,
        AcSecurityGroupDispCdRelModule,
        AcSecurityGroupDmTypeRelModule,
        AcSecurityGroupFmETypeRelModule,
        AcSecurityGroupGtTypeRelModule,
        AcSecurityGroupNcTypeRelModule,
        ItemMasterUiConfigModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./acSecurityGroup.component').then(m => m.AcSecurityGroupLoginIdModule)
  }
]),
        AcSecurityGroupComponent
    ],
})

class AcSecurityGroupModule { }

export { AcSecurityGroupModule };
