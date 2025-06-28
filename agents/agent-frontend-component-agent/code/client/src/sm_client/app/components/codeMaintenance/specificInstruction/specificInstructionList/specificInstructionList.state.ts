// 'use strict';
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { SpecificInstructionListComponent } from "./specificInstructionList.component";

export const specificInstructionListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.specificinstruction.specificinstructionlist",
  url: "/specificinstructionlist",
  component: SpecificInstructionListComponent
};

