import {Ng2StateDeclaration} from "@uirouter/angular";
import {EndUsePartModel} from './endUsePartModel.component';

export const endUsePartModelState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.endusepartmodel",
  url: "/endusepartmodel",
  component: EndUsePartModel,
  abstract: true
};