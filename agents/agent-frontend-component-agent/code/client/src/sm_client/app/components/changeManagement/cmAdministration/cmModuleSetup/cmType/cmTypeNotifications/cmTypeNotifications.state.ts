import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmTypeNotificationsComponent } from "./cmTypeNotifications.component";

export const cmTypeNotificationsState: Ng2StateDeclaration = {
  name: "app.cmtype.cmtypenotifications",
  url: "/cmtypenotifications",
  component: CmTypeNotificationsComponent,
  abstract: true
};