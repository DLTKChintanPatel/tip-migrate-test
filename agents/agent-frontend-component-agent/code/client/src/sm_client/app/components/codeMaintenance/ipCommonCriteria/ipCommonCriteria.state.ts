import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpCommonCriteria } from "./ipCommonCriteria.component";

export const ipCommonCriteriaState: Ng2StateDeclaration = { 
    name: "app.ipcommoncriteria",
    url: "/ipcommoncriteria",
    component: IpCommonCriteria,
    abstract: true
  };