import {Ng2StateDeclaration} from "@uirouter/angular";
import {IpInspectIdent} from "./ipInspectIdent.component";

export const IpInspectIdentState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ipinspect.ipinspectident",
    url: "/ipinspectident",
    component: IpInspectIdent,
    params: {
        "ipsn": null,
        "stateToReturn": null,
        "sessionSn": null,
        "isInitiating": null
    }
};
