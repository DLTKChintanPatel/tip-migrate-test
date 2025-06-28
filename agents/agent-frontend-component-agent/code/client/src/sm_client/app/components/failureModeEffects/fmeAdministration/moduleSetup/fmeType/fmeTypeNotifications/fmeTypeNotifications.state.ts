import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeTypeNotificationsComponent } from "./fmeTypeNotifications.component";

export const fmeTypeNotificationsState: Ng2StateDeclaration = {
    name: 'app.fmetype.fmetypenotifications',
    url: '/fmetypenotifications',
    component: FmeTypeNotificationsComponent
}