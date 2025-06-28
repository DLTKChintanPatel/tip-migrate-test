import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChPareto } from "./chPareto.component";

export const chParetoState: Ng2StateDeclaration = { 
  name: "app.chreports.chpareto",
  url: "/chpareto",
  component: ChPareto,
};