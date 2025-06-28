'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { loginIdSupplierAccessComponent } from "./loginIdSupplierAccess.component";

export const loginIdSupplierAccessState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid.loginidsupplieraccess",
  url: "/loginidsupplieraccess",
  component: loginIdSupplierAccessComponent,
};