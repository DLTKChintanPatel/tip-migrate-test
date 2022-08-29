import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeRelationsState } from "./caTypeRelations.state";
import { CaTypeRelations } from "./caTypeRelations.component";
import { CaTypeRelApprovalGroupModule } from "./caTypeRelApprovalGroup/caTypeRelApprovalGroup.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    CaTypeRelApprovalGroupModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelationsState
      ]
    }),
  ],
  declarations: [ CaTypeRelations ],
  entryComponents: []
})
class CaTypeRelationsModule { }

export { CaTypeRelationsModule };
