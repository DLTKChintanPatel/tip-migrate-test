import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TcManageIndentureComponent } from "./tcManageIndenture.component";
import { tcManageIndentureState } from "./tcManageIndenture.state";
import { TcManageIndentureEventHistoryModule } from "./tcManageIndentureEventHistory/tcManageIndentureEventHistory.module";
import { TipTreeListModule } from "../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipConditionFormatModule } from "../../tipBasicComponents/tip-condition-format/tip-condition-format.module";
import { DxCheckBoxModule } from "devextreme-angular";
import {TcManageIndentureNcModule} from "./tcManageIndentureNc/tcManageIndentureNc.module";
import {TcManageIndentureIpModule} from "./tcManageIndentureIp/tcManageIndentureIp.module";
import {TcManageIndentureDmModule} from "./tcManageIndentureDm/tcManageIndentureDm.module";
import {TcManageIndentureRiModule} from "./tcManageIndentureRi/tcManageIndentureRi.module";
import {TcManageIndentureTiModule} from "./tcManageIndentureTi/tcManageIndentureTi.module";
import {TcManageIndentureConfigModule} from "./tcManageIndentureConfig/tcManageIndentureConfig.module";
import {TcManageIndentureRoutingModule} from "./tcManageIndentureRouting/tcManageIndentureRouting.module";
import {TcManageIndentureLogEventsModule} from "./tcManageIndentureLogEvents/tcManageIndentureLogEvents.module";
import {TcManageIndentureViewEventModule} from "./tcManageIndentureViewEvent/tcManageIndentureViewEvent.module";
import {TipNodeViewModule} from "../../tipBasicComponents/tip-node-view/tip-node-view.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";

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
        //TcManageIndentureLogEventsModule,
        //TcManageIndentureViewEventModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureState
            ]
        }),
    ],
    declarations: [ TcManageIndentureComponent ],
    entryComponents: []
})

export class TcManageIndentureModule {}