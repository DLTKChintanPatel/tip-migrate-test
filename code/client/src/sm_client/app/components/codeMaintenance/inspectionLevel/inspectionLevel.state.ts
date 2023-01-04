import {Ng2StateDeclaration} from "@uirouter/angular";
import {InspectionLevel} from './inspectionLevel.component';

export const inspectionLevelState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.inspectionlevel",
  url: "/inspectionlevel",
  component: InspectionLevel,
  abstract: true
};