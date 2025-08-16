import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { queryBuildState } from "./queryBuild.state";
import { QueryBuild } from "./queryBuild.component";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { CommodityFindFormModule } from "../../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { PartGroupFindFormModule } from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { PartCriticalityFindFormModule } from "../../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { FormsModule } from "@angular/forms";
import { PartFamilyFindFormComponent } from "../../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component";
import { PartFamilyFindFormModule } from "../../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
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