'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaNotificationTemplate } from "./caNotificationTemplate.component";

export const caNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.canotificationtemplate",
  url: "/canotificationtemplate",
  component: CaNotificationTemplate,
};