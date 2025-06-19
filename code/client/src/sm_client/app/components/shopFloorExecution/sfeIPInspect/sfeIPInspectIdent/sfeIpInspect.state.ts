import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpInspectIdent } from "../../../ipInspect/ipInspectIdent/ipInspectIdent.component";

export const sfeIpInspectIdentState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfeipinspect.sfeipinspectident',
  url:  '/sfeipinspectident',
  component: IpInspectIdent,
  params: {
      "ipsn": null,
      "stateToReturn": null,
      "sessionSn": null,
      "isInitiating": null
  }
};