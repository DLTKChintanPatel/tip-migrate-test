import {Ng2StateDeclaration} from "@uirouter/angular";
import {amProcessToCommonCritComponent} from './amProcessToCommonCrit.component';

export const amProcessToCommonCritState: Ng2StateDeclaration = {
  name: "app.amprocesstocommonrelation.amprocesstocommoncrit",
  url: "/amprocesstocommoncrit",
  component: amProcessToCommonCritComponent
};