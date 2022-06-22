import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmJobTypeList} from './tmJobTypeList.component';

export const tmJobTypeListState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmjobtype.tmjobtypelist",
  url: "/tmjobtypelist",
  component: TmJobTypeList
};
