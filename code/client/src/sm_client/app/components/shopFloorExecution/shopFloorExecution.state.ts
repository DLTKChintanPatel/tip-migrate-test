import {Ng2StateDeclaration} from "@uirouter/angular";
import { ShopFloorExecutionComponent } from "./shopFloorExecution.component";

export const shopFloorExecutionState: Ng2StateDeclaration = {
  name: "app.shopfloorexecution",
  url: "/shopfloorexecution",
  component: ShopFloorExecutionComponent,
  abstract: true
};