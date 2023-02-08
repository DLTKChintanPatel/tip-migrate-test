import {Ng2StateDeclaration} from "@uirouter/angular";
import {Comments} from './comments.component';

export const commentsState: Ng2StateDeclaration = { 
  name: "app.riparameters.comments",
  url: "/comments",
  component: Comments
};