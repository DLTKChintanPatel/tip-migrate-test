import {Ng2StateDeclaration} from "@uirouter/angular";
import {DetectionControl} from './detectionControl.component';

export const detectionControlState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.detectioncontrol",
  url: "/detectioncontrol",
  component: DetectionControl,
  abstract: true
};