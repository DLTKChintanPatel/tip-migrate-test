import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmTypeNotificationComponent } from "./cmTypeNotification.component";

export const cmTypeNotificationState: Ng2StateDeclaration = {
  name: "app.cmtype.cmtypenotifications.cmtypenotification",
  url: "/cmtypenotification",
  component: CmTypeNotificationComponent
};