import {Ng2StateDeclaration} from "@uirouter/angular";
import { CmProcessingComponent } from './cmProcessing.component';

export const cmProcessingState: Ng2StateDeclaration = {
  name: "app.changemanagement.cmprocessing",
  url: "/cmprocessing",
  component: CmProcessingComponent
};