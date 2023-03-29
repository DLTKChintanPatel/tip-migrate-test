import { NgModule } from "@angular/core";
import {FormsModule} from "@angular/forms";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { DmHeaderPageGeneralState } from './dmHeaderPageGeneral.state';
import { DmHeaderPageGeneral } from './dmHeaderPageGeneral.component';
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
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