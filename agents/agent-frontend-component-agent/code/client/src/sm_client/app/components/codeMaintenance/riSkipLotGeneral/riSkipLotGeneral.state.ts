import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiSkipLotGeneral} from './riSkipLotGeneral.component';

export const riSkipLotGeneralState: Ng2StateDeclaration = { 
  name: "app.riskiplotgeneral",
  url: "/riskiplotgeneral",
  component: RiSkipLotGeneral,
  abstract: true
};