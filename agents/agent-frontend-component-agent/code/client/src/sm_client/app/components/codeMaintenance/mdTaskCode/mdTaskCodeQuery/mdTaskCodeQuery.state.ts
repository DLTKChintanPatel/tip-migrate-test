import {Ng2StateDeclaration} from "@uirouter/angular";
import {MdTaskCodeQuery} from './mdTaskCodeQuery.component';

export const mdTaskCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.mdtaskcode.mdtaskcodequery",
  url: "/mdtaskcodequery",
  component: MdTaskCodeQuery,
  params: {
    accessType: null,
    module: null
  },
};