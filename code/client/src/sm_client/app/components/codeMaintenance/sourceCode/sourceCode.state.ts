import {Ng2StateDeclaration} from "@uirouter/angular";
import {SourceCode} from './sourceCode.component';

export const sourceCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.sourcecode",
  url: "/sourcecode",
  component: SourceCode,
  abstract: true
};