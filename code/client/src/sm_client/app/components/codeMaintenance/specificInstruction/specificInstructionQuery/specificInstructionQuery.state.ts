// // LINT_TAG 310C0FC797D654905775EDC50F30E19BE801F7526ED4E733F0AA4454F17E28A2
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { SpecificInstructionQueryComponent } from "./specificInstructionQuery.component";

export const specificInstructionQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.specificinstruction.specificinstructionquery",
  url: "/specificinstructionquery",
  component: SpecificInstructionQueryComponent,
  params: {
    operationCode : null,   //Used on create of new NC
  },
};

