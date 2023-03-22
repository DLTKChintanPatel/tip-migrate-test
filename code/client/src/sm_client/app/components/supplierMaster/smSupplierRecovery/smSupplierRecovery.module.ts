import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { smSupplierRecoveryState } from "./smSupplierRecovery.state";

@NgModule({
    imports: [
        UIRouterModule.forChild({
          states: [smSupplierRecoveryState]
        }),
    ],
})
export class SmSupplierRecoveryModule {}
