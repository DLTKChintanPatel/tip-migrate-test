import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaTypeList } from "./caTypeList.component";

export const caTypeListState: Ng2StateDeclaration = { 
  name: "app.catype.catypelist",
  url: "/catypelist",
  component: CaTypeList
};