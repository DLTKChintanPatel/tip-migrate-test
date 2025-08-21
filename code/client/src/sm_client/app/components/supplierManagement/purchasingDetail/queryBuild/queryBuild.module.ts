import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { QueryBuild } from "./queryBuild.component";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { CommodityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { PartGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { PartCriticalityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { FormsModule } from "@angular/forms";
import { PartFamilyFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component";
import { PartFamilyFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        PartNumberFindFormModule,SupplierFindFormModule,
        CommodityFindFormModule,
        PartGroupFindFormModule,
        PartCriticalityFindFormModule,
        PartFamilyFindFormModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        RouteCodeFindFormModule
    ],
    declarations: [ QueryBuild ],})

export class QueryBuildModule {};