import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaTypeNotifications } from "./caNotifications.component";

export const caTypeNotificationsState: Ng2StateDeclaration = { 
  name: "app.catype.canotifications",
  url: "/canotifications",
  component: CaTypeNotifications
};