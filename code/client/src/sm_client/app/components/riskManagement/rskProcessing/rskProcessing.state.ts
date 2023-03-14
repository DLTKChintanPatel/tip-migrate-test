import {Ng2StateDeclaration} from "@uirouter/angular";
import { RskProcessingComponent } from './rskProcessing.component';

export const rskProcessingState: Ng2StateDeclaration = {
  name: "app.riskmanagement.rskprocessing",
  url: "/rskprocessing",
  component: RskProcessingComponent
};