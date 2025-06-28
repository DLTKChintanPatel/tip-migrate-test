import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { queryBuildState } from "./queryBuild.state";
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
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";


@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        UIRouterModule.forChild({
            states: [
                queryBuildState
            ]
        }),
        PartNumberFindFormModule,
        SupplierFindFormModule,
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
    declarations: [ QueryBuild ]
})

export class QueryBuildModule {};