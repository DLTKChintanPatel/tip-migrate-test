import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { DmType }  from './dmType.component';
import { dmTypeState } from './dmType.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        dmTypeState
      ]
    })
  ],
  declarations: [ DmType ],
  entryComponents: []
})
class NcTypeSetupModule { }

export { NcTypeSetupModule };
