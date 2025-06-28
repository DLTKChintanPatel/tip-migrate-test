import {Ng2StateDeclaration} from "@uirouter/angular";
import {IpInspectCreateUi} from "./ipInspectCreateUi.component";


export const IpInspectCreateUiState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ipinspect.ipinspectcreateui",
    url: "/ipinspectcreateui",
    component: IpInspectCreateUi
};
