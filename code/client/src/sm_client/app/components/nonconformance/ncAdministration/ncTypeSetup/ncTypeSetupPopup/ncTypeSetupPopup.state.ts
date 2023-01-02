import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTypeSetupPopup } from './ncTypeSetupPopup.component';

export const ncTypeSetupPopupState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetuppopup",
  url: "/popup",
  component: NcTypeSetupPopup
};