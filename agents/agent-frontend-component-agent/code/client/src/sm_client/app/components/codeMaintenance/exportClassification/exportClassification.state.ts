import {Ng2StateDeclaration} from "@uirouter/angular";
import {ExportClassification} from "./exportClassification.component";

export const exportClassificationState: Ng2StateDeclaration = {
    name: "app.codemaintenance.exportclassification",
    url: "/exportclassification",
    component: ExportClassification,
    abstract: true
};