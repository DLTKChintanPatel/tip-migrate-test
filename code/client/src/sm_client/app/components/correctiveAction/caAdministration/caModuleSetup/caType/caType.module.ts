import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeState } from "./caType.state";
import { CaType } from "./caType.component";
import { CaTypeListModule } from "./caTypeList/caTypeList.module";
import { CaTypeActivationModule } from "./activation/activation.module";
import { CaTypeIntegrationModule } from "./integration/integration.module";
import { CaTypeCodeUsageModule } from "./codeUsage/codeUsage.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeState
      ]
    }),
    CaTypeListModule,
    CaTypeActivationModule,
    CaTypeIntegrationModule,
    CaTypeCodeUsageModule
  ],
  declarations: [ CaType ],
  entryComponents: []
})
class CaTypeModule { }

export { CaTypeModule };
