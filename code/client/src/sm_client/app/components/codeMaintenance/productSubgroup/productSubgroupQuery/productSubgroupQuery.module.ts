import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {DxCheckBoxModule} from "devextreme-angular";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: State import disabled
// import {productSubgroupQueryState} from [state file];
import {ProductSubgroupQuery} from "./productSubgroupQuery.component";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [ProductSubgroupQuery],
})
class ProductSubgroupQueryModule { }

export { ProductSubgroupQueryModule };