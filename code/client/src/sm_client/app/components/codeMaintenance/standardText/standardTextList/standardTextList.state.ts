import {Ng2StateDeclaration} from "@uirouter/angular";
import {StandardTextList} from './standardTextList.component';

export const standardTextListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.standardtext.standardtextlist",
  url: "/standardtextlist",
  component: StandardTextList
};