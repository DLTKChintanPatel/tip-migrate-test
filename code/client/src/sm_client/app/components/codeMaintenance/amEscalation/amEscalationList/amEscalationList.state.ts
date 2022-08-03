import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmEscalationList} from './amEscalationList.component';

export const amEscalationListState: Ng2StateDeclaration = { 
  name: "app.amescalation.amescalationlist",
  url: "/amescalationlist",
  component: AmEscalationList
};