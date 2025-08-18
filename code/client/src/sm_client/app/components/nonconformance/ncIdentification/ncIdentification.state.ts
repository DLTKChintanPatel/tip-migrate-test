// MIGRATION: UI-Router state temporarily disabled during Angular Router migration
// This state will be converted to Angular Router route configuration

// Original UI-Router state:
/*
import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcIdentificationComponent } from "./ncIdentification.component";

export const ncIdentificationState: Ng2StateDeclaration = {
  name: "app.nonconformance.ncidentification",
  url: "/ncidentification",
  component: NcIdentificationComponent,
  params: {
    "ncType":               null,   //Used on create of new NC
    "ncsn":                 null,
    "stateToReturn":        null,
    "reverse":              false,
    "isCreateFromOtherMod": false,
    "ncDataInfo":           null,
    "fromModule":           null,
    "parentncsn":           null,
    "goToApprovals":        false,
    "fromPartSerialModal": false,
    "isHistoryModalOpen":   false, 
    "ncCreatingFromCH":  false
  }
};
*/

// TODO: Convert to Angular Router route in centralized routing configuration
