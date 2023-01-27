import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DmTypeIntegration } from "./dmTypeIntegration.component";
import { dmTypeIntegrationState } from "./dmTypeIntegration.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            dmTypeIntegrationState
        ]
      })
    ],
    declarations: [ DmTypeIntegration ],
  })
  class DmTypeIntegrationModule { }
  
  export { DmTypeIntegrationModule };