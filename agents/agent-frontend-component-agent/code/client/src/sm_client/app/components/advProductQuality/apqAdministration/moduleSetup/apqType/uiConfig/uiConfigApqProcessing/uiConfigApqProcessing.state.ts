import { Ng2StateDeclaration } from "@uirouter/angular";
import { ApqProcessingComponent } from 'src/sm_client/app/components/advProductQuality/apqProcessing/apqProcessing.component';

export const apqTypeUiConfigApqProcessingState: Ng2StateDeclaration = { 
  name: "app.apqtype.apqtypeuiconfig.apqprocessing",
  url: "/apqprocessing",
  component: ApqProcessingComponent,
};