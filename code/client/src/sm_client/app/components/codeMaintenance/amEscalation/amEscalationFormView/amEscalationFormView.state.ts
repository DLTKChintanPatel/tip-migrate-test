import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmEscalationFormView} from './amEscalationFormView.component';

export const amEscalationFormViewState: Ng2StateDeclaration = { 
  name: "app.amescalation.amescalationform",
  url: "/amescalationform",
  component: AmEscalationFormView
};