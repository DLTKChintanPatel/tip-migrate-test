import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {productSubgroupQueryState} from "./productSubgroupQuery.state";
import {ProductSubgroupQuery} from "./productSubgroupQuery.component";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                productSubgroupQueryState
            ]
        }),
    ],
    declarations: [ProductSubgroupQuery]
})
class ProductSubgroupQueryModule { }

export { ProductSubgroupQueryModule };