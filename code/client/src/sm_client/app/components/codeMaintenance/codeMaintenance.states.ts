import { Ng2StateDeclaration } from "@uirouter/angular";

// Import the base state
import { codeMaintenanceState } from "./codeMaintenance.state";

// Import feature state collections
import { mdCategoryCodeStates } from "./mdCategoryCode/mdCategoryCode.states";

export const codeMaintenanceStates: Ng2StateDeclaration[] = [
  // Base state first
  codeMaintenanceState,
  
  // Spread all feature states
  ...mdCategoryCodeStates,
];