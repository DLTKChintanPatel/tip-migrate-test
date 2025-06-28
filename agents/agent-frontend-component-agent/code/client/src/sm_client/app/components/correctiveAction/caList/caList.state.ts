import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaListComponent } from "./caList.component";

export const caListState: Ng2StateDeclaration = {
  name: "app.correctiveaction.calist",
  url: "/calist",
  component: CaListComponent,
  params:   {
    "data": null
  }
};