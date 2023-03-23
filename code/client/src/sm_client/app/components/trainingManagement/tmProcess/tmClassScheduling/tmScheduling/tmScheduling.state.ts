import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmSchedulingComponent } from "./tmScheduling.component";

export const tmSchedulingState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmclassscheduling.tmscheduling",
  url: "/tmscheduling",
  component: TmSchedulingComponent
};