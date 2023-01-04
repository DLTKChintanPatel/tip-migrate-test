import {Ng2StateDeclaration} from "@uirouter/angular";
import { AdvProductQualityComponent } from "./advProductQuality.component";

export const advProductQualityState: Ng2StateDeclaration = {
  name: "app.advproductquality",
  url: "/advproductquality",
  component: AdvProductQualityComponent,
  abstract: true
};