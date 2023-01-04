import {Ng2StateDeclaration} from "@uirouter/angular";
import {DetectionControlQuery} from './detectionControlQuery.component';

export const detectionControlQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.detectioncontrol.detectioncontrolquery",
  url: "/detectioncontrolquery",
  component: DetectionControlQuery
};