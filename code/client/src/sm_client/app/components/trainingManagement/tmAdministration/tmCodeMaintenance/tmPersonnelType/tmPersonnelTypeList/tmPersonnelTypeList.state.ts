import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmPersonnelTypeList} from './tmPersonnelTypeList.component';

export const TmPersonnelTypeListState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonneltype.tmpersonneltypelist",
  url: "/tmPersonnelTypelist",
  component: TmPersonnelTypeList
}