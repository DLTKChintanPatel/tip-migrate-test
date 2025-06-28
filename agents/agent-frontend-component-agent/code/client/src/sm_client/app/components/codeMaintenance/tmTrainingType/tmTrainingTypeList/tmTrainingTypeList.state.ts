import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmTrainingTypeList} from './tmTrainingTypeList.component';

export const tmTrainingTypeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmtrainingtype.tmtrainingtypelist",
  url: "/tmtrainingtypelist",
  component: TmTrainingTypeList
};