import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TcDetailModule } from "./tcDetail/tcDetail.module";
import { TcListModule } from "./tcList/tcList.module";
import { TraceableConfiguration } from "./traceableConfiguration.component";
import { TraceableConfigurationState } from "./traceableConfiguration.state";
import { TcManageIndentureModule } from "./tcManageIndenture/tcManageIndenture.module";



@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TcListModule,
    TcDetailModule,
    TipDownloadFileModule,
    TcManageIndentureModule,
    UIRouterModule.forChild({
        states: [
            TraceableConfigurationState
        ]
      }),
  ],
  declarations: [ TraceableConfiguration ],
  entryComponents: []
})
export class TraceableConfigurationModule { }

