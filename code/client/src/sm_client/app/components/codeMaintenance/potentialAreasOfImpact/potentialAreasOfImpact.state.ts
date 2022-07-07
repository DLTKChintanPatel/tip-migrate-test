import {Ng2StateDeclaration} from "@uirouter/angular";
import {PotentialAreasOfImpact} from './potentialAreasOfImpact.component';

export const potentialAreasOfImpactState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.potentialareasofimpact",
  url: "/potentialareasofimpact",
  component: PotentialAreasOfImpact,
  abstract: true
};