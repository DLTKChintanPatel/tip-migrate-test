import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskTypeComponent } from "./rskType.component";

export const rskTypeState: Ng2StateDeclaration = {
  name: "app.rskType",
  url: "/rskType",
  component: RskTypeComponent,
  abstract: true
};