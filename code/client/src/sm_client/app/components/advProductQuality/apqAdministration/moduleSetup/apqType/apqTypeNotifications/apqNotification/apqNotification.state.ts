import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApqNotification} from './apqNotification.component';

export const apqNotificationState: Ng2StateDeclaration = { 
  name: "app.apqtype.apqtypenotifications.apqnotification",
  url: "/apqnotification",
  component: ApqNotification
};