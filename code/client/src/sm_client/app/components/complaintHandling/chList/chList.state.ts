import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChListComponent } from "./chList.component";
export const chListState: Ng2StateDeclaration = {
  name: "app.complainthandling.chlist",
  url: "/chlist",
  component: ChListComponent,
  params: {
    "data": null
  }
};