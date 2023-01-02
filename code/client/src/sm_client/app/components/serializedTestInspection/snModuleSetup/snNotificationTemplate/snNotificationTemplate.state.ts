'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { SnNotificationTemplate } from "./snNotificationTemplate.component";

export const snNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.snnotificationtemplate",
  url: "/snnotificationtemplate",
  component: SnNotificationTemplate,
};