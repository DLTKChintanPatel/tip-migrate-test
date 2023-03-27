import {Ng2StateDeclaration} from "@uirouter/angular";
import {CmProcessingComponent} from "../../../changeManagement/cmProcessing/cmProcessing.component";

export const eventsUiConfigState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events.eventsuiconfig",
    url: "/eventsuiconfig",
    component: CmProcessingComponent,
};