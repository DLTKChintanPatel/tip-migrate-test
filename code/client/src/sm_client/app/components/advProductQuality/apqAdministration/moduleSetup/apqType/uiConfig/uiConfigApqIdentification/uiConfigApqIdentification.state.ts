import { Ng2StateDeclaration } from "@uirouter/angular";
import { ApqIdentificationComponent } from 'src/sm_client/app/components/advProductQuality/apqIdentification/apqIdentification.component';

export const apqTypeUiConfigApqIdentificationState: Ng2StateDeclaration = { 
  name: "app.apqtype.apqtypeuiconfig.apqidentification",
  url: "/apqidentification",
  component: ApqIdentificationComponent,
};