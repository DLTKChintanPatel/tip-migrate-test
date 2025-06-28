import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApqTypeComments} from './apqTypeComments.component';

export const apqTypeCommentsState: Ng2StateDeclaration = { 
  name: "app.apqtype.apqtypecomments",
  url: "/apqtypecomments",
  component: ApqTypeComments
};