'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { GtNotificationTemplate } from "./gtNotificationTemplate.component";

export const gtNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.gtnotificationtemplate",
  url: "/gtnotificationtemplate",
  component: GtNotificationTemplate,
};