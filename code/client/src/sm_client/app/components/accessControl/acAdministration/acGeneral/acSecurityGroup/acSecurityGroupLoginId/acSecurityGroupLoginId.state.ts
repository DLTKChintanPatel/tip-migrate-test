// LINT_TAG D66FADCE680FFB892C30DD143CD55B9877B41A6F9B9152DD4CB1255C9A3989B8
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { AcSecurityGroupLoginIdComponent } from "./acSecurityGroupLoginId.component";

export const acSecurityGroupLoginIdState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.acsecuritygroup.acsecuritygrouploginid",
  url: "/acsecuritygrouploginid",
  component: AcSecurityGroupLoginIdComponent
};