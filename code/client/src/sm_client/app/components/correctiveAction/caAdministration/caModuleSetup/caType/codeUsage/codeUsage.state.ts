import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaTypeCodeUsage } from "./codeUsage.component";

export const caTypeCodeUsageState: Ng2StateDeclaration = { 
  name: "app.catype.codeusage",
  url: "/codeusage",
  component: CaTypeCodeUsage
};