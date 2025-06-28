import {Ng2StateDeclaration} from "@uirouter/angular";
import {KeyWordFormView} from './keyWordFormView.component';

export const keyWordFormViewState: Ng2StateDeclaration = { 
  name: "app.keyword.keywordformview",
  url: "/keywordformview",
  component: KeyWordFormView
};