import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTypeSetupNotifications } from './ncTypeSetupNotifications.component';

export const ncTypeSetupNotificationsState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupnotifications",
  url: "/notifications",
  component: NcTypeSetupNotifications,
  abstract: true
};