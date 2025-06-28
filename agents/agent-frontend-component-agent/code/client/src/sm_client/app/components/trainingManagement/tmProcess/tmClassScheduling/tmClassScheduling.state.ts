import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmClassSchedulingComponent } from "./tmClassScheduling.component";

export const tmClassSchedulingState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmclassscheduling",
  url: "/tmclassscheduling",
  component: TmClassSchedulingComponent,
  abstract: true
};