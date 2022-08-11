import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { GtPMSchedule }  from './gtPMSchedule.component';
import { gtPMScheduleState } from './gtPMSchedule.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        gtPMScheduleState
      ]
    })
  ],
  declarations: [ GtPMSchedule ],
  entryComponents: []
})
class GtPMScheduleModule { }

export { GtPMScheduleModule };
