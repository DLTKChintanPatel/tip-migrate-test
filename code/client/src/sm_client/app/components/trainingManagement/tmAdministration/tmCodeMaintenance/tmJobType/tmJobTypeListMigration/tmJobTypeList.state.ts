import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmJobTypeList} from './tmJobTypeList.component';

export const tmJobTypeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.mdcategorycode.mdcategorycodelist",
  url: "/mdcategorycodelist",
  component: TmJobTypeList
};
