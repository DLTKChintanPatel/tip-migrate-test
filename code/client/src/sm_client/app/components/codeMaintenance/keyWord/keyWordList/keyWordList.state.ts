import {Ng2StateDeclaration} from "@uirouter/angular";
import {KeyWordList} from './keyWordList.component';

export const keyWordListState: Ng2StateDeclaration = { 
  name: "app.keyword.keywordlist",
  url: "/keywordlist",
  component: KeyWordList
};