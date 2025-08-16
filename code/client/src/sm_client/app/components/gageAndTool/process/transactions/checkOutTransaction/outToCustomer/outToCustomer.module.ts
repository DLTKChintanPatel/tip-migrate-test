import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ContractFindFormModule } from "../../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { ProgramFindFormModule } from "../../../../../common/findFormAngular/programFindForm/programFindForm.module";
import { TipInfoDrilldownModule } from "../../../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipTreeListModule } from "../../../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { OutToCustomerComponent } from "./outToCustomer.component";
import { outToCustomerState } from "./outToCustomer.state";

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
                outToCustomerState,
            ],
        }),
        CustomerFindFormModule,
        ContractFindFormModule,
        ProgramFindFormModule,
        TipInfoDrilldownModule,        
    ],
    declarations: [OutToCustomerComponent]
})

export class OutToCustomerModule {  }