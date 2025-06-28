import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { DmHeaderPageGeneralState } from './dmHeaderPageGeneral.state';
import { DmHeaderPageGeneral } from './dmHeaderPageGeneral.component';
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        DmHeaderPageGeneralState
      ]
    }),
    DxHtmlEditorModule,
    TipZoomMemoFormModule
  ],
  declarations: [DmHeaderPageGeneral]
})
class DmHeaderPageGeneralModule { }

export { DmHeaderPageGeneralModule };