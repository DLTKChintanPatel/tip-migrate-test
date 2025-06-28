import {Ng2StateDeclaration} from "@uirouter/angular";
import {KeyWord} from './keyWord.component';

export const keyWordState: Ng2StateDeclaration = { 
  name: "app.keyword",
  url: "/keyword",
  component: KeyWord,
  abstract: true
};