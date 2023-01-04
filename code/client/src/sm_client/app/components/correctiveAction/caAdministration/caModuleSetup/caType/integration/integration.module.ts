import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeIntegrationState } from "./integration.state";
import { CaTypeIntegration } from "./integration.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeIntegrationState
      ]
    }),
  ],
  declarations: [ CaTypeIntegration ],
  entryComponents: []
})
class CaTypeIntegrationModule { }

export { CaTypeIntegrationModule };
