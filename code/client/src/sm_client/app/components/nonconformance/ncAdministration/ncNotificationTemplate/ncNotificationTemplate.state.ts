'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcNotificationTemplate } from "./ncNotificationTemplate.component";

export const ncNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.ncnotificationtemplate",
  url: "/ncnotificationtemplate",
  component: NcNotificationTemplate,
};