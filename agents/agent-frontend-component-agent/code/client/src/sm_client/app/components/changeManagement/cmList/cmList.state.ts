import {Ng2StateDeclaration} from "@uirouter/angular";
import { CmListComponent } from "./cmList.component";

export const cmListState: Ng2StateDeclaration = {
  name: "app.changemanagement.cmlist",
  url: "/cmlist",
  component: CmListComponent,
  params: {
    "data": null
  }
};