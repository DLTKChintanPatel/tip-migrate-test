import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmPersonnelClassList} from './tmPersonnelClassList.component';

export const tmPersonnelClassListState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonnelclass.tmpersonnelclasslist",
  url: "/tmpersonnelclasslist",
  component: TmPersonnelClassList
};
