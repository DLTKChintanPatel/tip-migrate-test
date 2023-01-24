import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiMasterRelation} from './riMasterRelation.component';

export const riMasterRelationState: Ng2StateDeclaration = { 
  name: "app.rimasterrelation",
  url: "/rimasterrelation",
  component: RiMasterRelation,
  abstract: true
};