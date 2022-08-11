'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { CmNotificationTemplate } from "./cmNotificationTemplate.component";

export const cmNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.cmnotificationtemplate",
  url: "/cmnotificationtemplate",
  component: CmNotificationTemplate,
};