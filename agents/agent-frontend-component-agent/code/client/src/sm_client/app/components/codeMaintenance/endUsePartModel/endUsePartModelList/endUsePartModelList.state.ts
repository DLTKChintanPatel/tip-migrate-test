import {Ng2StateDeclaration} from "@uirouter/angular";
import {EndUsePartModelList} from './endUsePartModelList.component';

export const EndUsePartModelListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.endusepartmodel.endusepartmodellist",
  url: "/endusepartmodellist",
  component: EndUsePartModelList
};