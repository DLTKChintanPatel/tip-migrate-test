'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChNotificationTemplate } from "./chNotificationTemplate.component";

export const chNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.chnotificationtemplate",
  url: "/chnotificationtemplate",
  component: ChNotificationTemplate,
};