import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeVoidFormView} from './fmeVoidFormView.component';

export const fmeVoidFormViewState: Ng2StateDeclaration = { 
  name: "app.fmevoid.fmevoidform",
  url: "/fmevoidform",
  component: FmeVoidFormView
};