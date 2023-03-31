import {Ng2StateDeclaration} from "@uirouter/angular";
import { SourceInspectionComponent } from "./sourceInspection.component";

export const sourceInspectionState: Ng2StateDeclaration = { 
  name: "app.sourceinspection",
  url: "/sourceinspection",
  component: SourceInspectionComponent,
  abstract: true
};