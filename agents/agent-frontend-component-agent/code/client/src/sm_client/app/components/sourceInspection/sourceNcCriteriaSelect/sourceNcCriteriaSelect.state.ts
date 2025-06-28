import {Ng2StateDeclaration} from "@uirouter/angular";
import { SourceNcCriteriaSelectComponent } from "./sourceNcCriteriaSelect.component";

export const sourceNcCriteriaSelectState: Ng2StateDeclaration = { 
  name: "app.sourceinspection.sourcenccriteriaselect",
  url: "/sourcenccriteriaselect",
  component: SourceNcCriteriaSelectComponent,
  params: { data: null },     
};