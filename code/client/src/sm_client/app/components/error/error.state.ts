import {Ng2StateDeclaration} from "@uirouter/angular";
import { ErrorComponent } from "./error.component";

export const errorState: Ng2StateDeclaration = { 
  name: "error",
  url: "/error",
  component: ErrorComponent,
  params: {
    "data": null
  }
};