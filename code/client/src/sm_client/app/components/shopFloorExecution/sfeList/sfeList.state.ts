import {Ng2StateDeclaration} from "@uirouter/angular";
import { SfeListComponent } from "./sfeList.component";

export const sfeListState: Ng2StateDeclaration = {
  name: "app.shopfloorexecution.sfelist",
  url: "/sfelist",
  component: SfeListComponent,
  params: {
    "data": null
  }
};