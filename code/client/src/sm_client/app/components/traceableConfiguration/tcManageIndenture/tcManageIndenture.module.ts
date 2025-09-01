import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TcManageIndentureEventHistoryModule } from "./tcManageIndentureEventHistory/tcManageIndentureEventHistory.module";
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipConditionFormatModule } from "src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.module";
import { DxCheckBoxModule } from "devextreme-angular";
import {TcManageIndentureNcModule} from "./tcManageIndentureNc/tcManageIndentureNc.module";
import {TcManageIndentureIpModule} from "./tcManageIndentureIp/tcManageIndentureIp.module";
import {TcManageIndentureDmModule} from "./tcManageIndentureDm/tcManageIndentureDm.module";
import {TcManageIndentureRiModule} from "./tcManageIndentureRi/tcManageIndentureRi.module";
import {TcManageIndentureTiModule} from "./tcManageIndentureTi/tcManageIndentureTi.module";
import {TcManageIndentureConfigModule} from "./tcManageIndentureConfig/tcManageIndentureConfig.module";
import {TcManageIndentureRoutingModule} from "./tcManageIndentureRouting/tcManageIndentureRouting.module";
import {TipNodeViewModule} from "src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipTreeListModule,
        TipConditionFormatModule,
        TipDownloadFileModule,
        TcManageIndentureEventHistoryModule,
        TcManageIndentureNcModule,
        TcManageIndentureIpModule,
        TcManageIndentureDmModule,
        TcManageIndentureRiModule,
        TcManageIndentureTiModule,
        TcManageIndentureConfigModule,
        TcManageIndentureRoutingModule,
        TipNodeViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./tcManageIndenture.component').then(m => m.TcManageIndentureEventHistoryModule),
    children: []
  }
]),
        TcManageIndentureComponent
    ],
})

export class TcManageIndentureModule {}