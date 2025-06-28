import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaIdentificationComponent } from "./caIdentification.component";

export const caIdentificationState: Ng2StateDeclaration = {
  name: "app.correctiveaction.caidentification",
  url: "/caidentification",
  component: CaIdentificationComponent,
  params: {
    "caParams":                       null,
    "caType":                         null,   //Used on create of new CA
    "amIdentificationParams":         null,
    "casn":                           null,
    "caReturnState":                  null,
    "isCreateFromOtherMod":           false,
    "caDataInfo":                     null,
    "fromModule":                     null,
    "caReturnStateCasn":              null,
    "goToApprovals":                  false,
    "flowOverItemMasterDataSegments": false,
    "stateToReturnFromParent":        null
  }
};