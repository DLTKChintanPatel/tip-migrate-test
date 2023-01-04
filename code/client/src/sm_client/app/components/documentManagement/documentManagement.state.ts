'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { DocumentManagement } from "./documentManagement.component";

export const documentManagementState: Ng2StateDeclaration = { 
  name: "app.documentmanagement",
  url: "/documentmanagement",
  component: DocumentManagement,
};