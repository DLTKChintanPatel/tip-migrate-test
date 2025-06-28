import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskTypeNotificationComponent } from "./rskTypeNotification.component";

export const rskTypeNotificationState: Ng2StateDeclaration = {
  name: "app.rsktype.rsktypenotifications.rsktypenotification",
  url: "/rsktypenotification",
  component: RskTypeNotificationComponent
};