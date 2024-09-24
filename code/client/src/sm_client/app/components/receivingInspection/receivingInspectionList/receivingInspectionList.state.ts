
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ReceivingInspectionList } from "./receivingInspectionList.component";

export const ReceivingInspectionListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.receivinginspection.receivinginspectionlist",
    url: "/receivinginspectionlist",
    component: ReceivingInspectionList,
    params: {
      "data": null
    }
};
