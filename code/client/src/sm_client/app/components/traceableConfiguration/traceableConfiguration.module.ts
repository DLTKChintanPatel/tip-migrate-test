import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { TraceableConfigurationRoutingModule } from './traceableConfiguration-routing.module';
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TcDetailModule } from "./tcDetail/tcDetail.module";
import { TcListModule } from "./tcList/tcList.module";
import { TraceableConfiguration } from "./traceableConfiguration.component";
// MIGRATION: State files converted to Angular Router routes
import { TcManageIndentureModule } from './tcManageIndenture/tcManageIndenture.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TcListModule,
        TcDetailModule,
        TipDownloadFileModule,
        TcManageIndentureModule,
        // MIGRATION: Angular Router will be configured separately
        TraceableConfigurationRoutingModule,
        TraceableConfiguration
    ],
})
export class TraceableConfigurationModule { }

