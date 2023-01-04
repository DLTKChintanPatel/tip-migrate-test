import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChangeDispositionList} from './changeDispositionList.component';

export const changeDispositionListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.changedisposition.changedispositionlist",
  url: "/changedispositionlist",
  component: ChangeDispositionList
};