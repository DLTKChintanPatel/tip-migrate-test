import {Ng2StateDeclaration} from "@uirouter/angular";
import {ExportClassificationQuery} from "./exportClassificationQuery.component";

export const exportClassificationQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.exportclassification.exportclassificationquery",
    url: "/exportclassificationquery",
    component: ExportClassificationQuery
};