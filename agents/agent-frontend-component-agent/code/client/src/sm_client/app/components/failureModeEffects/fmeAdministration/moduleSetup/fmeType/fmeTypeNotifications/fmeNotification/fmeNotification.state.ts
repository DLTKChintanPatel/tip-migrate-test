import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeNotificationComponent } from "./fmeNotification.component";

export const fmeNotificationState: Ng2StateDeclaration = {
    name: 'app.fmetype.fmetypenotifications.fmenotification',
    url: '/fmenotification',
    component: FmeNotificationComponent
}