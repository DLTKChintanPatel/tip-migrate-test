import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmJobTypeFormView} from './tmJobTypeFormView.component';

export const tmJobTypeFormViewState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmjobtype.tmjobtypeformview",
  url: "/tmjobtypeformview",
  component: TmJobTypeFormView
};