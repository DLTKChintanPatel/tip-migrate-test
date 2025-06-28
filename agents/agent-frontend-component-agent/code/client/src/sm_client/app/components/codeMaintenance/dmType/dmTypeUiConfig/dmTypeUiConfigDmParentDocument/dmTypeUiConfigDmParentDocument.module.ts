import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { dmTypeUiConfigDmParentDocumentState } from './dmTypeUiConfigDmParentDocument.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        dmTypeUiConfigDmParentDocumentState
      ]
    }),
  ],
})
class DmTypeUiConfigDmParentDocumentModule { }

export { DmTypeUiConfigDmParentDocumentModule };
