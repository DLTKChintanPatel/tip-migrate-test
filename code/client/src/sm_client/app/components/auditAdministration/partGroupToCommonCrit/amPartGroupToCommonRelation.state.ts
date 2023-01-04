import {Ng2StateDeclaration} from "@uirouter/angular";
import { PartGroupToCommonCrit } from "./amPartGroupToCommonRelation.component";


export const partGroupToCommonCritState: Ng2StateDeclaration = { 
  name: "app.ampartgrouptocommonrelation",
  url: "/ampartgrouptocommonrelation",
  component: PartGroupToCommonCrit,
  abstract: true
};