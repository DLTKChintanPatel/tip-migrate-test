import {Ng2StateDeclaration} from "@uirouter/angular";
import { SfeOperationsComponent } from "./sfeOperations.component";

export const sfeOperationsState: Ng2StateDeclaration = {
  name: "app.shopfloorexecution.sfeoperations",
  url: '/sfeoperations',
  component: SfeOperationsComponent,
};