'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { AmNotificationTemplate } from "./amNotificationTemplate.component";

export const amNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.amnotificationtemplate",
  url: "/amnotificationtemplate",
  component: AmNotificationTemplate,
};