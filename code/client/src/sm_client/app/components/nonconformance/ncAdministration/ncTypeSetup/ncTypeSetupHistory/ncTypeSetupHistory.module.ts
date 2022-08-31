import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupHistory }  from './ncTypeSetupHistory.component';
import { ncTypeSetupHistoryState } from '././ncTypeSetupHistory.state';
import { GenericHistoryModule } from "src/sm_client/app/components/tipTypeParameterComponents/genericHistory/genericHistory.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GenericHistoryModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupHistoryState
      ]
    }),
  ],
  declarations: [ NcTypeSetupHistory ],
  entryComponents: []
})
class NcTypeSetupHistoryModule { }

export { NcTypeSetupHistoryModule };
