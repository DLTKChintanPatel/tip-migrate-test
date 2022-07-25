import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApqProcessingComponent } from './apqProcessing.component';

export const apqProcessingState: Ng2StateDeclaration = {
  name: "app.advproductquality.apqprocessing",
  url: "/apqprocessing",
  component: ApqProcessingComponent
};