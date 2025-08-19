import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {} from "@uirouter/angular";
import {productSubgroupFormViewState} from "./productSubgroupFormView.state";
import {ProductSubgroupFormView} from "./productSubgroupFormView.component";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ProductSubgroupFormView]
})
class ProductSubgroupFormViewModule { }

export { ProductSubgroupFormViewModule };