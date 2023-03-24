import {Ng2StateDeclaration} from "@uirouter/angular";
import { SourceIdentificationComponent } from "./sourceIdentification.component";

export const sourceIdentificationState: Ng2StateDeclaration = { 
  name: "app.sourceinspection.identification",
  url: "/sourcelist",
  component: SourceIdentificationComponent,
};