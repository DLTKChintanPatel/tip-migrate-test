import {Ng2StateDeclaration} from "@uirouter/angular";
import {IssuedToUpdate} from './issuedToUpdate.component';

export const IssuedToUpdateState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.issuedtoupdate",
  url: "/issuedtoupdate",
  component: IssuedToUpdate
};