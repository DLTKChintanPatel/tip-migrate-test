import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmEvaluationComponent } from "./dmEvaluation.component";

export const dmEvaluationState: Ng2StateDeclaration = {
  name: "app.documentmanagement.dmprocess.dmevaluation",
  url: "/dmevaluation",
  component: DmEvaluationComponent,
  abstract: true
};