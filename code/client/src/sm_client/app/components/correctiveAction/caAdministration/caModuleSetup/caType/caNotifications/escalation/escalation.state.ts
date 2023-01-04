import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaEscalation } from "./escalation.component";

export const caEscalationState: Ng2StateDeclaration = { 
  name: "app.catype.canotifications.escalation",
  url: "/escalation",
  component: CaEscalation
};