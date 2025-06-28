import {Ng2StateDeclaration} from "@uirouter/angular";
import {CmVoidList} from './cmVoidList.component';

export const cmVoidListState: Ng2StateDeclaration = { 
  name: "app.cmvoid.cmvoidlist",
  url: "/cmvoidlist",
  component: CmVoidList
};