import {Ng2StateDeclaration} from "@uirouter/angular";
import {IpInspectResultComponent} from "./ipInspectResult.component";

export const IpInspectResultState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ipinspect.ipinspectresult",
    url: "/ipinspectresult",
    component: IpInspectResultComponent,
    params: {
      "ncsn": null,
      "ncNumber": null,
      "ncStatus": null,
      "isHistoryModalOpen": false
    }
};
