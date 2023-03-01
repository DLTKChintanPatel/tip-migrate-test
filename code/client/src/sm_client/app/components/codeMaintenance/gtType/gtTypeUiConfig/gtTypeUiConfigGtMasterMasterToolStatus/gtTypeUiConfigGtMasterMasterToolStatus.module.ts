import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { gtTypeUiConfigDmParentDocumentState } from "./gtTypeUiConfigGtMasterMasterToolStatus.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        gtTypeUiConfigDmParentDocumentState
      ]
    }),
  ],
})
class GtTypeUiConfigDmParentDocumentModule { }

export { GtTypeUiConfigDmParentDocumentModule };
