import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CmTypeEscalationModule } from "./cmTypeEscalation/cmTypeEscalation.module";
import { CmTypeNotificationModule } from "./cmTypeNotification/cmTypeNotification.module";
import { CmTypeNotificationsComponent } from "./cmTypeNotifications.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { cmTypeNotificationsState } from ...;

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    CmTypeNotificationModule,
    CmTypeEscalationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ CmTypeNotificationsComponent ],
})
class CmTypeNotificationsModule { }

export { CmTypeNotificationsModule };
