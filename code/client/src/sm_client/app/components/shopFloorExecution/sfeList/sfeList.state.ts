import {Ng2StateDeclaration} from "@uirouter/angular";

export const sfeListState: Ng2StateDeclaration = {
  name: "app.shopfloorexecution.sfelist",
  url: "/sfelist",
  component: SfeListComponent,
  params: {
    "data": null
  }
};