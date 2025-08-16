import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular/ui/check-box";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { StockRoomFindFormModule } from "../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { ToolTypeFindFormModule } from "../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { GtInactiveTools }  from './gtInactiveTools.component';
import { gtInactiveToolsState } from './gtInactiveTools.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    ToolTypeFindFormModule,
    StockRoomFindFormModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,    
    UIRouterModule.forChild({
      states: [
        gtInactiveToolsState
      ]
    })
  ],
  declarations: [ GtInactiveTools ],
  
})
class GtInactiveToolsModule { }

export { GtInactiveToolsModule };
