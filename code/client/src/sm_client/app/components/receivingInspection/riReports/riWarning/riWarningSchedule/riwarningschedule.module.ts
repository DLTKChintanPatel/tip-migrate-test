import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riWarningScheduleState } from "./riWarningSchedule.state";
import { RiWarningSchedule } from "./riWarningSchedule.component";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
 
@NgModule({
  imports: [
    FormsModule,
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