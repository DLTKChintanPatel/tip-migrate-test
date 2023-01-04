import {Ng2StateDeclaration} from "@uirouter/angular";
import {ExportClassificationList} from "./exportClassificationList.component";

export const exportClassificationListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.exportclassification.exportclassificationlist",
    url: "/exportclassificationlist",
    component: ExportClassificationList
};