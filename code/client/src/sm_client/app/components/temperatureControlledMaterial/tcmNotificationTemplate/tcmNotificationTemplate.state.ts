'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TcmNotificationTemplate } from "./tcmNotificationTemplate.component";

export const tcmNotificationTemplateState: Ng2StateDeclaration = { 
  name: "app.tcmnotificationtemplate",
  url: "/tcmnotificationtemplate",
  component: TcmNotificationTemplate,
};