import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmTrainingMethodList} from './tmTrainingMethodList.component';

export const tmTrainingMethodListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmtrainingmethod.tmtrainingmethodlist",
  url: "/tmtrainingmethodlist",
  component: TmTrainingMethodList
};