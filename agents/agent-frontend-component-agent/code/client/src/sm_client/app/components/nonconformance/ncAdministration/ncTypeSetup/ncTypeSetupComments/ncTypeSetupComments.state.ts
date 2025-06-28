import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTypeSetupComments } from './ncTypeSetupComments.component';

export const ncTypeSetupCommentsState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupcomments",
  url: "/comments",
  component: NcTypeSetupComments
};