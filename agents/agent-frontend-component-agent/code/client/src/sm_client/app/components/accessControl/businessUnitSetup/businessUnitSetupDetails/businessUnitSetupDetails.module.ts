import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { BusinessUnitSetupDetailsComponent } from "./businessUnitSetupDetails.component";
import { businessUnitSetupDetailsState } from "./businessUnitSetupDetails.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                businessUnitSetupDetailsState
            ]
        }),
    ],
    declarations: [ BusinessUnitSetupDetailsComponent ]
})

export class BusinessUnitSetupDetailsModule {};