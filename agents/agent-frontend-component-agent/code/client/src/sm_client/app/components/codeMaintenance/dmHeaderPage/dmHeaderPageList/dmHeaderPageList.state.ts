import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmHeaderPageList} from './dmHeaderPageList.component';

export const DmHeaderPageListState: Ng2StateDeclaration = { 
  name: "app.dmheaderpage.dmheaderpagelist",
  url: "/dmheaderpagelist",
  component: DmHeaderPageList
};