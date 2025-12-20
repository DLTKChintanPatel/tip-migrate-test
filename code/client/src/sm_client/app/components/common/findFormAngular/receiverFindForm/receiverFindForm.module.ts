import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { ReceiverFindFormComponent } from "./receiverFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipInfoDrilldownModule } from '../../tipInfoDrilldown/tipInfoDrilldown.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipInfoDrilldownModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        ReceiverFindFormComponent
    ],
    exports: [
        ReceiverFindFormComponent
    ],
})
class ReceiverFindFormModule { }

export { ReceiverFindFormModule };