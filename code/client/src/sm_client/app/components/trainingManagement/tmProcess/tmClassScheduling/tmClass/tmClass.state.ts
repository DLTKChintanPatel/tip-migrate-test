import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmClassComponent } from "./tmClass.component";

export const tmClassState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmclassscheduling.tmclass",
  url: "/tmclass",
  component: TmClassComponent,
  abstract: true
};