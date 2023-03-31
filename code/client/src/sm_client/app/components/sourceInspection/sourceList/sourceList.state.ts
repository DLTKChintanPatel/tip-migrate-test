import {Ng2StateDeclaration} from "@uirouter/angular";
import { SourceListComponent } from "./sourceList.component";

export const sourceListState: Ng2StateDeclaration = { 
  name: "app.sourceinspection.sourcelist",
  url: "/sourcelist",
  component: SourceListComponent,
  params: { data: null }
};