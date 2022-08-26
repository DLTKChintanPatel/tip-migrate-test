import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTypeSetupNotification } from './ncTypeSetupNotification.component';

export const ncTypeSetupNotificationState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupnotifications.notification",
  url: "/notification",
  component: NcTypeSetupNotification
};