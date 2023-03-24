import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TcListModule } from "./tcList/tcList.module";
import { TraceableConfiguration } from "./traceableConfiguration.component";
import { TraceableConfigurationState } from "./traceableConfiguration.state";



@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TcListModule,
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

