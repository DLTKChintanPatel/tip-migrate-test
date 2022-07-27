import {Ng2StateDeclaration} from "@uirouter/angular";
import {InspectionLevelList} from './inspectionLevelList.component';

export const inspectionLevelListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.inspectionlevel.inspectionlevellist",
  url: "/inspectionlevellist",
  component: InspectionLevelList
};