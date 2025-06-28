'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmNotificationTemplate } from "./dmNotificationTemplate.component";

export const dmNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.dmnotificationtemplate",
  url: "/dmnotificationtemplate",
  component: DmNotificationTemplate,
};