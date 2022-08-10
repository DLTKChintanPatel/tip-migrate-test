'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApqNotificationTemplate } from "./apqNotificationTemplate.component";

export const apqNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.apqnotificationtemplate",
  url: "/apqnotificationtemplate",
  component: ApqNotificationTemplate,
};