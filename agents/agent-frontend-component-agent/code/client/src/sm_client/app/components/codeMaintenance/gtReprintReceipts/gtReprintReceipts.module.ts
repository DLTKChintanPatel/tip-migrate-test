import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { GtReprintReceipts }  from './gtReprintReceipts.component';
import { gtReprintReceiptsState } from './gtReprintReceipts.state';

@NgModule({
  imports: [
    CommonModule,
    TipDownloadFileModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    LoginIdFindFormModule,
    AssetNumberFindFormModule,
    UIRouterModule.forChild({
      states: [
        gtReprintReceiptsState
      ]
    })
  ],
  declarations: [ GtReprintReceipts ],
  
})
class GtReprintReceiptsModule { }

export { GtReprintReceiptsModule };
