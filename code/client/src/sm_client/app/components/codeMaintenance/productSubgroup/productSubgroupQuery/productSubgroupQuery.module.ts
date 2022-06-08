import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {productSubgroupQueryState} from "./productSubgroupQuery.state";
import {ProductSubgroupQuery} from "./productSubgroupQuery.component";

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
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