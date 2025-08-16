import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { PoNumberFindFormModule } from "../../../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { SupplierFindFormModule } from "../../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipInfoDrilldownModule } from "../../../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipTreeListModule } from "../../../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { OutToSupplierComponent } from "./outToSupplier.component";
import { outToSupplierState } from "./outToSupplier.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipTreeListModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                outToSupplierState,
            ],
        }),
        SupplierFindFormModule,
        PoNumberFindFormModule,
        TipInfoDrilldownModule,
    ],
    declarations: [OutToSupplierComponent]
})

export class OutToSupplierModule {  }