import {Ng2StateDeclaration} from "@uirouter/angular";
import {KeyWordQuery} from './keyWordQuery.component';

export const keyWordQueryState: Ng2StateDeclaration = { 
  name: "app.keyword.keywordquery",
  url: "/keywordquery",
  component: KeyWordQuery
};