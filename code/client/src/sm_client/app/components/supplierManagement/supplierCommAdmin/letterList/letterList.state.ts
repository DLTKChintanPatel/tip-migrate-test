import {Ng2StateDeclaration} from "@uirouter/angular";
import {LetterList} from './letterList.component';

export const letterListState: Ng2StateDeclaration = {
  name: "app.codemaintenance.suppliercommadmin.letterlist",
  url: "/letterlist",
  component: LetterList
};