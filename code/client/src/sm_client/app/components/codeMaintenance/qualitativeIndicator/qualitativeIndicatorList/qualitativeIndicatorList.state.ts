import {Ng2StateDeclaration} from "@uirouter/angular";
import {QualitativeIndicatorList} from './qualitativeIndicatorList.component';

export const qualitativeIndicatorListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.qualitativeindicator.qualitativeindicatorlist",
  url: "/qualitativeindicatorlist",
  component: QualitativeIndicatorList
};