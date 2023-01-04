import {Ng2StateDeclaration} from "@uirouter/angular";
import {DetectionControlList} from './detectionControlList.component';

export const detectionControlListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.detectioncontrol.detectioncontrollist",
  url: "/detectioncontrollist",
  component: DetectionControlList
};