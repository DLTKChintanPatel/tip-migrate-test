import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { keyWordFormViewState } from './keyWordFormView.state';
import { KeyWordFormView } from './keyWordFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import {DxCheckBoxModule} from "devextreme-angular";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        keyWordFormViewState
      ]
    }),
  ],
  declarations: [KeyWordFormView]
})
class KeyWordFormViewModule { }

export { KeyWordFormViewModule };
