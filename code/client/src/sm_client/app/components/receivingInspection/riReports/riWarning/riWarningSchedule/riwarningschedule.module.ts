import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { riWarningScheduleState } from "./riWarningSchedule.state";
import { RiWarningSchedule } from "./riWarningSchedule.component";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
 
@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riWarningScheduleState
      ]
    }),
  ],
  declarations: [RiWarningSchedule]
})
class RiWarningScheduleModule { }
 
export { RiWarningScheduleModule };