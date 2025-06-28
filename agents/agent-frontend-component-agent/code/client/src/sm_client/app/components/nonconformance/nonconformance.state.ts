import {Ng2StateDeclaration} from "@uirouter/angular";
import { NonconformanceComponent } from "./nonconformance.component";

export const nonconformanceState: Ng2StateDeclaration = {
  name: "app.nonconformance",
  url: "/nonconformance",
  component: NonconformanceComponent,
  abstract: true
};