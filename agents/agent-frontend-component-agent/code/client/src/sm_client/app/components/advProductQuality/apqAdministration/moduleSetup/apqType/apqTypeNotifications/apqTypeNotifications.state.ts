import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApqTypeNotifications} from './apqTypeNotifications.component';

export const apqTypeNotificationsState: Ng2StateDeclaration = { 
  name: "app.apqtype.apqtypenotifications",
  url: "/apqtypenotifications",
  component: ApqTypeNotifications,
  abstract: true
};