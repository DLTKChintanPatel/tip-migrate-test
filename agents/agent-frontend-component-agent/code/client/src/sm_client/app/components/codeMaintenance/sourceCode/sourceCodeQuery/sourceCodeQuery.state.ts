import {Ng2StateDeclaration} from "@uirouter/angular";
import {SourceCodeQuery} from './sourceCodeQuery.component';

export const sourceCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.sourcecode.sourcecodequery",
  url: "/sourcecodequery",
  component: SourceCodeQuery
};