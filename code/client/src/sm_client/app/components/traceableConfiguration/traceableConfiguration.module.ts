import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TraceableConfigurationRoutingModule } from './traceableConfiguration-routing.module';
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TcDetailModule } from "./tcDetail/tcDetail.module";
import { TcListModule } from "./tcList/tcList.module";
import { TraceableConfiguration } from "./traceableConfiguration.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { TraceableConfigurationState } from ...;
import { TcManageIndentureModule } from "./tcManageIndenture/tcManageIndenture.module";



@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TcListModule,
    TcDetailModule,
    TipDownloadFileModule,
    TcManageIndentureModule,
        // MIGRATION: Angular Router will be configured separately
        TraceableConfigurationRoutingModule
    ],
  declarations: [ TraceableConfiguration ],
  
})
export class TraceableConfigurationModule { }

