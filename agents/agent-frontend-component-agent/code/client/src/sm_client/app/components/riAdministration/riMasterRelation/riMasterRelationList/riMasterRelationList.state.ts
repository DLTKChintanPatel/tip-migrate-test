import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiMasterRelationList} from './riMasterRelationList.component';

export const riMasterRelationListState: Ng2StateDeclaration = { 
  name: "app.rimasterrelation.rimasterrelationlist",
  url: "/rimasterrelationlist",
  component: RiMasterRelationList
};