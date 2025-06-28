import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApqListComponent } from "./apqList.component";

export const apqListState: Ng2StateDeclaration = {
  name: "app.advproductquality.apqlist",
  url: "/apqlist",
  component: ApqListComponent,
  params: {
    "data": null
  }
};