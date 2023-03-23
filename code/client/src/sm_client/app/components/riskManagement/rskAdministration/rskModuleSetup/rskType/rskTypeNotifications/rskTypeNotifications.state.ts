import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskTypeNotificationsComponent } from "./rskTypeNotifications.component";

export const rskTypeNotificationsState: Ng2StateDeclaration = {
  name: "app.rsktype.rsktypenotifications",
  url: "/rsktypenotifications",
  component: RskTypeNotificationsComponent,
  abstract: true
};