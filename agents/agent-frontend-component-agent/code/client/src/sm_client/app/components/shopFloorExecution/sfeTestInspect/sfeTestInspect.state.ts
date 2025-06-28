import {Ng2StateDeclaration} from "@uirouter/angular";
import { SfeTestInspectComponent } from "./sfeTestInspect.component";

export const sfeTestInspectState: Ng2StateDeclaration = {
  name: "app.shopfloorexecution.sfetestinspect",
  url: "/sfetestinspect",
  component: SfeTestInspectComponent,
  abstract: true
};