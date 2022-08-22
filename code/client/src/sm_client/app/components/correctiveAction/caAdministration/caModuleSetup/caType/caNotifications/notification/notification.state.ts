import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaNotification } from "./notification.component";

export const caNotificationState: Ng2StateDeclaration = { 
  name: "app.catype.canotifications.notification",
  url: "/notification",
  component: CaNotification
};